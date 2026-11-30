import {
	FlashList,
	type FlashListProps,
	type ListRenderItem,
} from '@shopify/flash-list';
import { StyleSheet, View } from 'react-native';

import type { Task } from '@/entities/task';
import { ToggleTaskCard } from '@/features/toggle-task';

const TASK_GAP = 16;

const NO_CONTENT_ANCHORING = { disabled: true };

type TaskListOwnedProp =
	| 'data'
	| 'renderItem'
	| 'keyExtractor'
	| 'ItemSeparatorComponent'
	| 'maintainVisibleContentPosition';

interface TaskListProps extends Omit<FlashListProps<Task>, TaskListOwnedProp> {
	tasks: Task[];
}

function getTaskKey(task: Task) {
	return task.id;
}

const renderTask: ListRenderItem<Task> = ({ item }) => (
	<ToggleTaskCard task={item} />
);

function TaskSeparator() {
	return <View style={styles.separator} />;
}

export function TaskList({
	tasks,
	contentContainerStyle,
	...listProps
}: TaskListProps) {
	return (
		<FlashList
			data={tasks}
			keyExtractor={getTaskKey}
			renderItem={renderTask}
			ItemSeparatorComponent={TaskSeparator}
			maintainVisibleContentPosition={NO_CONTENT_ANCHORING}
			showsVerticalScrollIndicator={false}
			contentContainerStyle={[styles.content, contentContainerStyle]}
			ListEmptyComponentStyle={styles.empty}
			{...listProps}
		/>
	);
}

const styles = StyleSheet.create({
	content: {
		flexGrow: 1,
	},
	empty: {
		flex: 1,
	},
	separator: {
		height: TASK_GAP,
	},
});
