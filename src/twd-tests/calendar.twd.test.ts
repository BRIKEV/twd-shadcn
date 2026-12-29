import { twd, screenDom, userEvent } from 'twd-js';
import { describe, it } from 'twd-js/runner';
import { format } from 'date-fns';

// Each day is a button named after its full date, for example
// "Tuesday, December 15th, 2026", with "Today" or "selected" around it.
// findByRole waits for the day, so it also waits for the lazy-loaded page.
const findDay = (date: Date) =>
  screenDom.findByRole('button', { name: new RegExp(format(date, 'PPPP')) });

describe('Calendar Component', () => {
  it('selects a day and verifies selected state', async () => {
    await twd.visit('/calendar');

    // Today is selected initially
    const now = new Date();
    twd.should(await findDay(now), 'have.attr', 'data-selected-single', 'true');

    // Pick a different day in the same month
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() === 15 ? 16 : 15);
    await userEvent.click(await findDay(target));

    // The selection moves to the new day
    twd.should(await findDay(target), 'have.attr', 'data-selected-single', 'true');
    twd.should(await findDay(now), 'not.have.attr', 'data-selected-single', 'true');
  });

  it('changes month/year via selects and navigates months with buttons', async () => {
    await twd.visit('/calendar');

    // Controls
    const monthSelect = await screenDom.findByRole('combobox', { name: /month/i });
    const yearSelect = await screenDom.findByRole('combobox', { name: /year/i });

    // Target a different month/year than "now" using calendar's abbreviated month labels
    // Generate the month label dynamically to be locale-agnostic
    const targetYear = new Date().getFullYear() - 1; // previous year to ensure change
    const targetMonthIndex = 11; // December (0-indexed)
    const targetMonthDate = new Date(targetYear, targetMonthIndex, 1);
    const targetMonthLabel = targetMonthDate.toLocaleString('default', { month: 'short' });

    await userEvent.selectOptions(monthSelect, targetMonthLabel);
    await userEvent.selectOptions(yearSelect, `${targetYear}`);

    // Verify a day in the chosen month/year exists and can be selected
    const targetDate = new Date(targetYear, 11, 15); // Dec 15 of target year
    await userEvent.click(await findDay(targetDate));
    twd.should(await findDay(targetDate), 'have.attr', 'data-selected-single', 'true');

    // Navigate to next month and check a date from that month renders
    const nextBtn = await screenDom.findByRole('button', { name: /next month/i });
    await userEvent.click(nextBtn);

    twd.should(await findDay(new Date(targetYear + 1, 0, 15)), 'be.visible');

    // Navigate back to previous month and check December is shown again
    const prevBtn = await screenDom.findByRole('button', { name: /previous month/i });
    await userEvent.click(prevBtn);

    twd.should(await findDay(targetDate), 'be.visible');
  });
});
