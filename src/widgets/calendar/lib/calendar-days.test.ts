import { toDateKey } from '@/shared/lib/date';

import { getMonthWeeks, getWeekDays, shiftDate } from './calendar-days';

// Month indexes are zero-based: 10 is November.
const THURSDAY = new Date(2026, 10, 26);

describe('getWeekDays', () => {
	it('returns Monday to Sunday of the week', () => {
		const days = getWeekDays(THURSDAY).map(toDateKey);

		expect(days).toEqual([
			'2026-11-23',
			'2026-11-24',
			'2026-11-25',
			'2026-11-26',
			'2026-11-27',
			'2026-11-28',
			'2026-11-29',
		]);
	});
});

describe('getMonthWeeks', () => {
	it('splits the month into full Monday-first weeks', () => {
		const weeks = getMonthWeeks(THURSDAY);

		expect(weeks.every(week => week.length === 7)).toBe(true);
		expect(toDateKey(weeks[0][0])).toBe('2026-10-26');
		expect(toDateKey(weeks[weeks.length - 1][6])).toBe('2026-12-06');
	});

	it('includes every day of the month exactly once', () => {
		const novemberDays = getMonthWeeks(THURSDAY)
			.flat()
			.filter(day => day.getMonth() === 10);

		expect(novemberDays).toHaveLength(30);
	});
});

describe('shiftDate', () => {
	it('moves by one unit of the current view', () => {
		expect(toDateKey(shiftDate(THURSDAY, 'day', 1))).toBe('2026-11-27');
		expect(toDateKey(shiftDate(THURSDAY, 'week', -1))).toBe('2026-11-19');
		expect(toDateKey(shiftDate(THURSDAY, 'month', 1))).toBe('2026-12-26');
	});

	it('clamps to the last day when the next month is shorter', () => {
		const january31 = new Date(2026, 0, 31);

		expect(toDateKey(shiftDate(january31, 'month', 1))).toBe('2026-02-28');
	});
});
