import { useRouter } from 'expo-router';

import { toDateKey } from '@/shared/lib/date';

// The create-task form sheet is a route, so any screen can open it and the
// native stack owns presenting, dragging and dismissing it.
export function useOpenCreateTask(defaultDueDate?: Date) {
	const router = useRouter();

	return function openCreateTask() {
		router.push({
			pathname: '/create-task',
			params: defaultDueDate ? { dueDate: toDateKey(defaultDueDate) } : {},
		});
	};
}
