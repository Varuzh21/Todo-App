import { useQuery } from '@tanstack/react-query';

import { userQueries } from '@/entities/user';

export function useProfile(userId: number) {
	const {
		data: profile,
		isPending,
		isError,
		refetch,
	} = useQuery(userQueries.profile(userId));

	function reloadProfile() {
		refetch();
	}

	return { profile, isPending, isError, reloadProfile };
}
