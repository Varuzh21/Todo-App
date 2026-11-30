import type { User } from '../model/user-schema';
import { toProfile } from './to-profile';

function createUser(overrides: Partial<User>): User {
	return {
		id: 1,
		username: 'emilys',
		firstName: 'Emily',
		lastName: 'Johnson',
		email: 'emily.johnson@x.dummyjson.com',
		phone: '+81 965-431-3024',
		gender: 'female',
		birthDate: '1996-5-30',
		image: 'https://dummyjson.com/icon/emilys/128',
		...overrides,
	};
}

describe('toProfile', () => {
	it('maps a DummyJSON user to the saved profile shape', () => {
		expect(toProfile(createUser({}))).toEqual({
			fullName: 'Emily Johnson',
			email: 'emily.johnson@x.dummyjson.com',
			phone: '+81 965-431-3024',
			gender: 'female',
			birthDate: '1996-05-30',
			imageUrl: 'https://dummyjson.com/icon/emilys/128',
		});
	});

	it('drops a gender the app does not support', () => {
		expect(toProfile(createUser({ gender: 'other' })).gender).toBeNull();
	});

	it('drops a birth date it cannot parse', () => {
		expect(
			toProfile(createUser({ birthDate: 'not a date' })).birthDate,
		).toBeNull();
	});
});
