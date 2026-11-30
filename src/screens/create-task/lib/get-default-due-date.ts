import { fromDateKey } from '@/shared/lib/date';

import { createTaskParamsSchema } from '../schema/create-task-params.schema';

export function getDefaultDueDate(params: unknown) {
	const { dueDate } = createTaskParamsSchema.parse(params);

	return dueDate ? fromDateKey(dueDate) : new Date();
}
