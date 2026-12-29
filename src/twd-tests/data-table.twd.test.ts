import { twd, screenDom, screenDomGlobal, userEvent, within, expect } from 'twd-js';
import { describe, it } from 'twd-js/runner';

// This page also shows the source of these tests, so text such as an email can
// appear twice. Look inside the table instead of in the whole page.
const findTable = async () => within(await screenDom.findByRole('table'));

const EMAILS = [
  'ken99@example.com',
  'Abe45@example.com',
  'Monserrat44@example.com',
  'Silas22@example.com',
  'carmella@example.com',
];

const toggleColumn = async (name: string) => {
  await userEvent.click(await screenDom.findByRole('button', { name: 'Columns' }));
  // The menu is rendered in a portal, outside the app container
  await userEvent.click(await screenDomGlobal.findByRole('menuitemcheckbox', { name }));
  // Radix keeps the page inert until the menu is gone
  await twd.waitFor(() => {
    expect(screenDomGlobal.queryByRole('menu')).to.equal(null);
  });
};

describe('Data Table Component', () => {
  it('renders table with headers, rows, and controls', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    // Column headers
    await table.findByRole('columnheader', { name: 'Select all' });
    await table.findByRole('columnheader', { name: 'Status' });
    await table.findByRole('columnheader', { name: 'Email' });
    await table.findByRole('columnheader', { name: 'Amount' });

    // Controls
    const filterInput = await screenDom.findByRole('textbox', { name: 'Filter emails' });
    twd.should(filterInput, 'have.attr', 'placeholder', 'Filter emails...');
    twd.should(await screenDom.findByRole('button', { name: 'Columns' }), 'be.visible');

    // Rows
    for (const email of EMAILS) {
      twd.should(await table.findByText(email), 'be.visible');
    }
    expect(await table.findAllByText('success')).to.have.length(3);
    expect(await table.findAllByText('processing')).to.have.length(1);
    expect(await table.findAllByText('failed')).to.have.length(1);

    twd.should(await screenDom.findByText('0 of 5 row(s) selected.'), 'be.visible');
  });

  it('filters table rows by email input', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    const filterInput = await screenDom.findByRole('textbox', { name: 'Filter emails' });
    await userEvent.type(filterInput, 'ken99');

    await twd.waitFor(() => {
      expect(table.queryByText('Abe45@example.com')).to.equal(null);
    });
    await table.findByText('ken99@example.com');

    // A filter without matches shows the empty state
    await userEvent.type(filterInput, 'x');
    await table.findByText('No results.');

    await userEvent.clear(filterInput);
    await table.findByText('ken99@example.com');
    await table.findByText('Abe45@example.com');
  });

  it('toggles column visibility via column selector dropdown', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    await toggleColumn('status');
    expect(table.queryByRole('columnheader', { name: 'Status' })).to.equal(null);

    // The menu remembers which columns are hidden
    await userEvent.click(await screenDom.findByRole('button', { name: 'Columns' }));
    const status = await screenDomGlobal.findByRole('menuitemcheckbox', { name: 'status' });
    const email = await screenDomGlobal.findByRole('menuitemcheckbox', { name: 'email' });
    twd.should(status, 'have.attr', 'aria-checked', 'false');
    twd.should(email, 'have.attr', 'aria-checked', 'true');

    await userEvent.click(status);
    await table.findByRole('columnheader', { name: 'Status' });
  });

  it('selects and deselects individual rows', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    const [firstRow] = await table.findAllByRole('checkbox', { name: 'Select row' });
    twd.should(firstRow, 'have.attr', 'aria-checked', 'false');

    await userEvent.click(firstRow);
    await screenDom.findByText('1 of 5 row(s) selected.');
    twd.should(firstRow, 'have.attr', 'aria-checked', 'true');

    await userEvent.click(firstRow);
    await screenDom.findByText('0 of 5 row(s) selected.');
    twd.should(firstRow, 'have.attr', 'aria-checked', 'false');
  });

  it('selects and deselects all rows using header checkbox', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    const selectAll = await table.findByRole('checkbox', { name: 'Select all' });
    const rows = await table.findAllByRole('checkbox', { name: 'Select row' });

    await userEvent.click(selectAll);
    await screenDom.findByText('5 of 5 row(s) selected.');
    rows.forEach((row) => twd.should(row, 'have.attr', 'aria-checked', 'true'));

    await userEvent.click(selectAll);
    await screenDom.findByText('0 of 5 row(s) selected.');
    rows.forEach((row) => twd.should(row, 'have.attr', 'aria-checked', 'false'));
  });

  it('sorts table by email column', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    const sortButton = await table.findByRole('button', { name: 'Email' });
    const ascending = [
      'Abe45@example.com',
      'carmella@example.com',
      'ken99@example.com',
      'Monserrat44@example.com',
      'Silas22@example.com',
    ];
    const shownEmails = () =>
      table.getAllByText(/@example\.com$/).map((cell) => cell.textContent);

    expect(shownEmails()).to.deep.equal(EMAILS);

    await userEvent.click(sortButton);
    await twd.waitFor(() => expect(shownEmails()).to.deep.equal(ascending));

    await userEvent.click(sortButton);
    await twd.waitFor(() => expect(shownEmails()).to.deep.equal([...ascending].reverse()));
  });

  it('opens and interacts with row action dropdown menu', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    const [firstMenu] = await table.findAllByRole('button', { name: 'Open menu' });
    await userEvent.click(firstMenu);

    // The menu is rendered in a portal
    const menu = within(await screenDomGlobal.findByRole('menu'));
    twd.should(await menu.findByText('Actions'), 'be.visible');
    await menu.findByRole('menuitem', { name: 'Copy payment ID' });
    await menu.findByRole('menuitem', { name: 'View payment details' });

    // Selecting an item closes the menu
    await userEvent.click(await menu.findByRole('menuitem', { name: 'View customer' }));
    await twd.waitFor(() => {
      expect(screenDomGlobal.queryByRole('menu')).to.equal(null);
    });
  });

  it('handles multiple column visibility toggles', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    await toggleColumn('email');
    await toggleColumn('amount');
    expect(table.queryByRole('columnheader', { name: 'Email' })).to.equal(null);
    expect(table.queryByRole('columnheader', { name: 'Amount' })).to.equal(null);

    await toggleColumn('email');
    await toggleColumn('amount');
    await table.findByRole('columnheader', { name: 'Email' });
    await table.findByRole('columnheader', { name: 'Amount' });
  });

  it('maintains row selection state after filtering', async () => {
    await twd.visit('/data-table');
    const table = await findTable();

    // Select ken99, the first row
    const [firstRow] = await table.findAllByRole('checkbox', { name: 'Select row' });
    await userEvent.click(firstRow);
    await screenDom.findByText('1 of 5 row(s) selected.');

    // The count only covers the rows that match the filter
    const filterInput = await screenDom.findByRole('textbox', { name: 'Filter emails' });
    await userEvent.type(filterInput, 'abe45');
    await screenDom.findByText('0 of 1 row(s) selected.');

    // The selection is still there without the filter
    await userEvent.clear(filterInput);
    await screenDom.findByText('1 of 5 row(s) selected.');
  });
});
