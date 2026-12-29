import { twd, screenDom, userEvent, expect } from 'twd-js';
import { describe, it, beforeEach } from 'twd-js/runner';
import { toast } from 'sonner';

describe('Sonner Component', () => {
  beforeEach(() => {
    // Toasts live in a store outside React, so they survive twd.visit
    toast.dismiss();
  });

  it('should show a toast and undo from its action', async () => {
    await twd.visit('/sonner');

    await userEvent.click(await screenDom.findByRole('button', { name: 'Show Toast' }));

    twd.should(await screenDom.findByText('Event has been created'), 'be.visible');
    twd.should(await screenDom.findByText('Sunday, December 03, 2023 at 9:00 AM'), 'be.visible');

    // The action closes its toast and shows another one
    await userEvent.click(await screenDom.findByRole('button', { name: 'Undo' }));
    twd.should(await screenDom.findByText('Event has been undone'), 'be.visible');
    await twd.waitFor(() => {
      expect(screenDom.queryByText('Event has been created')).to.equal(null);
    });
  });
});
