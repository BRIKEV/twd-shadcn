import { twd, screenDom, screenDomGlobal, userEvent, within, expect } from 'twd-js';
import { describe, it, beforeEach } from 'twd-js/runner';
import { toast } from 'sonner';
import members from './mocks/members.json';

const findRow = (name: string) => screenDom.findByRole('row', { name: new RegExp(name) });

// Menus, selects and dialogs are rendered in portals: use screenDomGlobal
const choose = async (select: HTMLElement, option: string) => {
  await userEvent.click(select);
  await userEvent.click(await screenDomGlobal.findByRole('option', { name: option }));
};

const openInvite = async () => {
  await userEvent.click(await screenDom.findByRole('button', { name: 'Invite member' }));
  return within(await screenDomGlobal.findByRole('dialog', { name: 'Invite a member' }));
};

const dialogCloses = (role: 'dialog' | 'alertdialog') =>
  twd.waitFor(() => {
    expect(screenDomGlobal.queryByRole(role)).to.equal(null);
  });

describe('Team members', () => {
  beforeEach(async () => {
    twd.clearRequestMockRules();
    toast.dismiss(); // toasts live in a store outside React
    await twd.mockRequest('getMembers', {
      method: 'GET',
      url: '/api/members',
      response: members,
      status: 200,
    });
  });

  it('invites a member with a role', async () => {
    await twd.mockRequest('inviteMember', {
      method: 'POST',
      url: '/api/members',
      response: {
        id: '6',
        name: 'Katherine Johnson',
        email: 'katherine@example.com',
        role: 'admin',
        status: 'invited',
      },
      status: 201,
    });
    await twd.visit('/team');
    await findRow('Ada Lovelace');

    const dialog = await openInvite();
    await userEvent.type(await dialog.findByLabelText('Name'), 'Katherine Johnson');
    await userEvent.type(await dialog.findByLabelText('Email'), 'katherine@example.com');
    await choose(await dialog.findByRole('combobox', { name: 'Role' }), 'Admin');
    await userEvent.click(await dialog.findByRole('button', { name: 'Send invite' }));

    const { request } = await twd.waitForRequest('inviteMember');
    expect(request).to.deep.equal({
      name: 'Katherine Johnson',
      email: 'katherine@example.com',
      role: 'admin',
    });

    await dialogCloses('dialog');
    const row = within(await findRow('Katherine Johnson'));
    twd.should(await row.findByText('invited'), 'be.visible');
    await screenDom.findByText('Invite sent to katherine@example.com');
    await screenDom.findByText('Showing 6 of 6 members');
  });

  it('asks for valid data before it sends an invite', async () => {
    // Nothing should reach this mock
    await twd.mockRequest('inviteMember', {
      method: 'POST',
      url: '/api/members',
      response: { message: 'The form was sent with invalid data.' },
      status: 400,
    });
    await twd.visit('/team');

    const dialog = await openInvite();
    const send = await dialog.findByRole('button', { name: 'Send invite' });
    await userEvent.click(send);

    await dialog.findByText('Enter a name.');
    await dialog.findByText('Enter an email.');
    await dialog.findByText('Choose a role.');

    // Each message goes away once its field is right
    await userEvent.type(await dialog.findByLabelText('Name'), 'Alan');
    const email = await dialog.findByLabelText('Email');
    await userEvent.type(email, 'alan@');
    await dialog.findByText('Enter a valid email.');
    twd.should(email, 'have.attr', 'aria-invalid', 'true');
    await userEvent.type(email, 'example.com');
    twd.should(email, 'have.attr', 'aria-invalid', 'false');
    expect(dialog.queryByText('Enter a name.')).to.equal(null);

    // Without a role the invite is still not sent
    await userEvent.click(send);
    await dialog.findByText('Choose a role.');
    expect(twd.getRequestCount('inviteMember')).to.equal(0);
  });

  it('keeps the form when the invite fails, so it can be fixed', async () => {
    await twd.mockRequest('inviteMember', {
      method: 'POST',
      url: '/api/members',
      response: { message: 'grace@example.com is already in the team.' },
      status: 409,
    });
    await twd.visit('/team');

    const dialog = await openInvite();
    await userEvent.type(await dialog.findByLabelText('Name'), 'Grace Murray');
    const email = await dialog.findByLabelText('Email');
    await userEvent.type(email, 'grace@example.com');
    await choose(await dialog.findByRole('combobox', { name: 'Role' }), 'Viewer');
    const send = await dialog.findByRole('button', { name: 'Send invite' });
    await userEvent.click(send);

    const alert = await dialog.findByRole('alert');
    twd.should(alert, 'have.text', 'grace@example.com is already in the team.');
    twd.should(await dialog.findByLabelText('Name'), 'have.value', 'Grace Murray');

    // The same alias replaces the mock: now the API accepts the invite
    await twd.mockRequest('inviteMember', {
      method: 'POST',
      url: '/api/members',
      response: {
        id: '6',
        name: 'Grace Murray',
        email: 'murray@example.com',
        role: 'viewer',
        status: 'invited',
      },
      status: 201,
    });
    await userEvent.clear(email);
    await userEvent.type(email, 'murray@example.com');
    await userEvent.click(send);

    await dialogCloses('dialog');
    await findRow('Grace Murray');
  });

  it('filters the table and hides a column', async () => {
    await twd.visit('/team');
    await screenDom.findByText('Showing 5 of 5 members');

    await choose(await screenDom.findByRole('combobox', { name: 'Filter by role' }), 'Member');
    await screenDom.findByText('Showing 2 of 5 members');

    const nameFilter = await screenDom.findByRole('textbox', { name: 'Filter by name' });
    await userEvent.type(nameFilter, 'alan');
    await screenDom.findByText('Showing 1 of 5 members');
    twd.should(await findRow('Alan Turing'), 'be.visible');

    await userEvent.click(await screenDom.findByRole('button', { name: 'Columns' }));
    await userEvent.click(await screenDomGlobal.findByRole('menuitemcheckbox', { name: 'email' }));
    await twd.waitFor(() => {
      expect(screenDom.queryByRole('columnheader', { name: 'Email' })).to.equal(null);
    });

    await userEvent.type(nameFilter, ' x');
    await screenDom.findByText('No members match the filters.');
  });

  it('changes a role and removes a member from the row menu', async () => {
    await twd.mockRequest('updateRole', {
      method: 'PATCH',
      url: '/api/members/3',
      response: { ...members[2], role: 'viewer' },
      status: 200,
    });
    await twd.mockRequest('removeMember', {
      method: 'DELETE',
      url: '/api/members/4',
      response: null,
      status: 204,
    });
    await twd.visit('/team');

    await userEvent.click(await screenDom.findByRole('button', { name: 'Actions for Alan Turing' }));
    await userEvent.click(await screenDomGlobal.findByRole('menuitemradio', { name: 'Viewer' }));
    const { request } = await twd.waitForRequest('updateRole');
    expect(request).to.deep.equal({ role: 'viewer' });
    await within(await findRow('Alan Turing')).findByText('Viewer');

    // Radix hides the page from assistive technology until the menu closes,
    // and findByRole follows the same rule, so it waits for that
    await userEvent.click(
      await screenDom.findByRole('button', { name: 'Actions for Linus Torvalds' })
    );
    await userEvent.click(
      await screenDomGlobal.findByRole('menuitem', { name: 'Remove from team' })
    );
    const confirm = within(
      await screenDomGlobal.findByRole('alertdialog', { name: 'Remove Linus Torvalds?' })
    );
    await userEvent.click(await confirm.findByRole('button', { name: 'Remove member' }));

    await twd.waitForRequest('removeMember');
    await dialogCloses('alertdialog');
    await screenDom.findByText('Showing 4 of 4 members');
    expect(screenDom.queryByRole('row', { name: /Linus Torvalds/ })).to.equal(null);
  });

  it('offers to try again when the team cannot be loaded', async () => {
    await twd.mockRequest('getMembers', {
      method: 'GET',
      url: '/api/members',
      response: { message: 'The service is not available.' },
      status: 500,
    });
    await twd.visit('/team');
    await screenDom.findByText('The team could not be loaded.');

    await twd.mockRequest('getMembers', {
      method: 'GET',
      url: '/api/members',
      response: members,
      status: 200,
    });
    await userEvent.click(await screenDom.findByRole('button', { name: 'Try again' }));

    twd.should(await findRow('Ada Lovelace'), 'be.visible');
  });
});
