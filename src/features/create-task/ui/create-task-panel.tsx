import { useUserId } from '@/entities/session';

import { useCreateTask } from '../model/use-create-task';
import type { CreateTaskValues } from '../schema/create-task.schema';
import { CreateTaskForm } from './create-task-form';
import { CreateTaskSuccess } from './create-task-success';

interface CreateTaskPanelProps {
	defaultDueDate: Date;
	onClose: () => void;
}

export function CreateTaskPanel({
	defaultDueDate,
	onClose,
}: CreateTaskPanelProps) {
	const userId = useUserId();
	const { createTask, isPending, isSuccess, isError } = useCreateTask();

	function handleSubmit(values: CreateTaskValues) {
		createTask({ ...values, userId });
	}

	if (isSuccess) {
		return <CreateTaskSuccess onProceed={onClose} />;
	}

	return (
		<CreateTaskForm
			defaultDueDate={defaultDueDate}
			isPending={isPending}
			isError={isError}
			onSubmit={handleSubmit}
		/>
	);
}
