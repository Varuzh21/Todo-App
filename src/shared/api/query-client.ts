import { QueryClient } from '@tanstack/react-query';

import { setupFocusManager } from './focus-manager';

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 30_000,
			gcTime: 5 * 60_000,
		},
		mutations: { retry: 0 },
	},
});

setupFocusManager();
