import { z } from 'zod';

export const createTaskParamsSchema = z.object({
	dueDate: z.iso.date().optional().catch(undefined),
});
