import { twd, screenDom, userEvent, within, expect } from 'twd-js';
import { describe, it } from 'twd-js/runner';

describe('Home', () => {
  it('should list the components and open one', async () => {
    await twd.visit('/');

    const components = within(await screenDom.findByRole('region', { name: 'Components' }));
    expect(await components.findAllByRole('link')).to.have.length(23);

    await userEvent.click(await components.findByRole('link', { name: 'Accordion' }));

    await screenDom.findByRole('heading', { level: 1, name: 'Accordion' });
    await twd.url().should('contain.url', '/accordion');
  });

  it('should go back to the list from a component', async () => {
    await twd.visit('/button');
    // Every page has this link, and the previous page stays on screen while the
    // next one loads. Wait for the title so the click lands on the right page.
    await screenDom.findByRole('heading', { level: 1, name: 'Button' });

    await userEvent.click(await screenDom.findByRole('link', { name: '← Back to Home' }));

    await screenDom.findByRole('heading', { name: 'Tests for your shadcn/ui components' });
  });
});
