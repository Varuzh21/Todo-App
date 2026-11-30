import { getRelativeDayLabel } from './get-relative-day-label';

const TODAY = new Date(2026, 10, 30, 9, 0);

describe('getRelativeDayLabel', () => {
	it.each([
		[new Date(2026, 10, 30, 23, 59), 'Today'],
		[new Date(2026, 11, 1), 'Tomorrow'],
		[new Date(2026, 10, 29), 'Yesterday'],
		[new Date(2026, 11, 3), 'In 3 Days'],
		[new Date(2026, 10, 25), '5 Days Ago'],
	])('labels %s as %s', (date, label) => {
		expect(getRelativeDayLabel(date, TODAY)).toBe(label);
	});
});
