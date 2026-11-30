import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { TaskStatus } from '@/entities/task';
import { CreateTaskFab } from '@/features/create-task';
import { COLORS } from '@/shared/config/theme';
import { ListEmpty } from '@/shared/ui/list-empty';

import { useStatusTasks } from '../model/use-status-tasks';
import { TaskList } from './task-list';

const LIST_PADDING = 20;

interface StatusTaskListProps {
	status: TaskStatus;
}

export function StatusTaskList({ status }: StatusTaskListProps) {
	const insets = useSafeAreaInsets();
	const { tasks, isPending } = useStatusTasks(status);

	return (
		<View style={styles.container}>
			<TaskList
				tasks={tasks}
				contentContainerStyle={{
					paddingVertical: LIST_PADDING,
					paddingLeft: insets.left + LIST_PADDING,
					paddingRight: insets.right + LIST_PADDING,
				}}
				ListEmptyComponent={
					<ListEmpty isPending={isPending} message='Nothing to show here' />
				}
			/>
			<CreateTaskFab />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
});
