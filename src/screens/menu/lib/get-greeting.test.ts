import { getGreeting } from './get-greeting';

function atHour(hour: number) {
	return new Date(2026, 10, 30, hour, 0);
}

describe('getGreeting', () => {
	it.each([
		[0, 'Good morning'],
		[11, 'Good morning'],
		[12, 'Good afternoon'],
		[17, 'Good afternoon'],
		[18, 'Good evening'],
		[23, 'Good evening'],
	])('greets at %i:00 with %s', (hour, greeting) => {
		expect(getGreeting(atHour(hour))).toBe(greeting);
	});
});
