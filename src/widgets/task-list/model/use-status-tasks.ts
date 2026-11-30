import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useUserId } from '@/entities/session';
import {
	isTaskInStatus,
	type Task,
	type TaskStatus,
	taskQueries,
} from '@/entities/task';
import { toDateKey } from '@/shared/lib/date';

export function useStatusTasks(status: TaskStatus) {
	const userId = useUserId();
	const todayKey = toDateKey(new Date());

	const selectByStatus = useCallback(
		(tasks: Task[]) =>
			tasks.filter(task => isTaskInStatus(task, status, todayKey)),
		[status, todayKey],
	);

	const { data: tasks = [], isPending } = useQuery({
		...taskQueries.list(userId),
		select: selectByStatus,
	});

	return { tasks, isPending };
}
