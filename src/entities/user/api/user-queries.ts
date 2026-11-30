import { queryOptions } from '@tanstack/react-query';

import { getProfile } from './get-profile';

export const userQueries = {
	all: () => ['user'] as const,
	profile: (userId: number) =>
		queryOptions({
			queryKey: [...userQueries.all(), 'profile', userId],
			queryFn: ({ signal }) => getProfile(userId, signal),
			networkMode: 'offlineFirst',
		}),
};
