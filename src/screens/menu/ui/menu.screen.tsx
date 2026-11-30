import { useQuery } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserId } from '@/entities/session';
import { userQueries } from '@/entities/user';
import { useOpenCreateTask } from '@/features/create-task';
import { COLORS } from '@/shared/config/theme';
import { ListEmpty } from '@/shared/ui/list-empty';
import { TaskList } from '@/widgets/task-list';

import { useTaskSummary } from '../model/use-task-summary';
import { DashboardHeader } from './dashboard-header';
import { DashboardOverview } from './dashboard-overview';

const SCREEN_PADDING = 20;

function getFirstName(fullName: string | undefined) {
	return fullName?.trim().split(/\s+/)[0] || null;
}

export function MenuScreen() {
	const userId = useUserId();
	const openCreateTask = useOpenCreateTask();
	const { data: summary, isPending } = useTaskSummary(userId);
	const { data: profile } = useQuery(userQueries.profile(userId));

	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
			<View style={styles.header}>
				<DashboardHeader firstName={getFirstName(profile?.fullName)} />
			</View>

			<TaskList
				tasks={summary?.todayTasks ?? []}
				ListHeaderComponent={
					summary && (
						<DashboardOverview summary={summary} onAddTask={openCreateTask} />
					)
				}
				ListEmptyComponent={
					<ListEmpty isPending={isPending} message='No tasks for today' />
				}
				contentContainerStyle={styles.listContent}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	header: {
		paddingHorizontal: SCREEN_PADDING,
		paddingTop: 12,
		paddingBottom: 20,
	},
	listContent: {
		paddingHorizontal: SCREEN_PADDING,
		paddingBottom: SCREEN_PADDING,
	},
});
