import type { Task } from './task-schema';
import { isTaskInStatus } from './task-status';

const TODAY_KEY = '2026-11-30';

function createTask(overrides: Partial<Task>): Task {
	return {
		id: 'task-1',
		title: 'Write tests',
		isCompleted: false,
		dueDate: TODAY_KEY,
		userId: 1,
		createdAt: '2026-11-01T10:00:00.000Z',
		...overrides,
	};
}

describe('isTaskInStatus', () => {
	it('puts an open task due before today behind schedule', () => {
		const task = createTask({ dueDate: '2026-11-29' });

		expect(isTaskInStatus(task, 'behind-schedule', TODAY_KEY)).toBe(true);
		expect(isTaskInStatus(task, 'upcoming', TODAY_KEY)).toBe(false);
	});

	it('counts an open task due today as upcoming', () => {
		const task = createTask({ dueDate: TODAY_KEY });

		expect(isTaskInStatus(task, 'upcoming', TODAY_KEY)).toBe(true);
		expect(isTaskInStatus(task, 'behind-schedule', TODAY_KEY)).toBe(false);
	});

	it('counts an open task due later as upcoming', () => {
		const task = createTask({ dueDate: '2026-12-15' });

		expect(isTaskInStatus(task, 'upcoming', TODAY_KEY)).toBe(true);
	});

	it('keeps a completed task out of the open statuses, whatever its date', () => {
		const overdueTask = createTask({
			dueDate: '2026-11-01',
			isCompleted: true,
		});

		expect(isTaskInStatus(overdueTask, 'completed', TODAY_KEY)).toBe(true);
		expect(isTaskInStatus(overdueTask, 'behind-schedule', TODAY_KEY)).toBe(
			false,
		);
		expect(isTaskInStatus(overdueTask, 'upcoming', TODAY_KEY)).toBe(false);
	});

	it('orders dates across a month boundary by their keys', () => {
		const task = createTask({ dueDate: '2026-10-31' });

		expect(isTaskInStatus(task, 'behind-schedule', '2026-11-01')).toBe(true);
	});
});
