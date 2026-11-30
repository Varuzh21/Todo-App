import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserId } from '@/entities/session';
import { useOpenCreateTask } from '@/features/create-task';
import { COLORS, PALETTE } from '@/shared/config/theme';
import { Button } from '@/shared/ui/button';
import { PlusIcon, SearchIcon } from '@/shared/ui/icons';
import { Input } from '@/shared/ui/input';
import { ListEmpty } from '@/shared/ui/list-empty';
import { Logo } from '@/shared/ui/logo';
import { CalendarViewTabs, useCalendar } from '@/widgets/calendar';
import { TaskList } from '@/widgets/task-list';

import { useCalendarTasks } from '../model/use-calendar-tasks';
import { CalendarListHeader } from './calendar-list-header';

const SCREEN_PADDING = 20;

export function CalendarScreen() {
	const userId = useUserId();
	const calendar = useCalendar();
	const [searchQuery, setSearchQuery] = useState('');
	const { tasks, isPending, isSearching } = useCalendarTasks({
		userId,
		selectedDate: calendar.selectedDate,
		searchQuery,
	});
	const openCreateTask = useOpenCreateTask(calendar.selectedDate);

	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
			<View style={styles.toolbar}>
				<View style={styles.topBar}>
					<Logo orientation='horizontal' iconSize={32} />
					<View style={styles.search}>
						<Input
							icon={<SearchIcon color={COLORS.textSecondary} />}
							value={searchQuery}
							placeholder='Search for Tasks, date, ...'
							onChangeText={setSearchQuery}
							autoCapitalize='none'
							autoCorrect={false}
							clearButtonMode='while-editing'
							returnKeyType='search'
						/>
					</View>
				</View>

				<View style={styles.viewRow}>
					<CalendarViewTabs
						viewMode={calendar.viewMode}
						onChange={calendar.setViewMode}
					/>
					<Button
						label='Add Task'
						icon={<PlusIcon width={16} height={16} color={PALETTE.white} />}
						onPress={openCreateTask}
						style={styles.addTaskButton}
					/>
				</View>
			</View>

			<TaskList
				tasks={tasks}
				ListHeaderComponent={
					<CalendarListHeader
						isSearching={isSearching}
						selectedDate={calendar.selectedDate}
						viewMode={calendar.viewMode}
						onSelectDate={calendar.selectDate}
						onPrevious={calendar.showPrevious}
						onNext={calendar.showNext}
					/>
				}
				ListEmptyComponent={
					<ListEmpty
						isPending={isPending}
						message={isSearching ? 'No tasks found' : 'No tasks for this day'}
					/>
				}
				contentContainerStyle={styles.listContent}
				keyboardShouldPersistTaps='handled'
				keyboardDismissMode='on-drag'
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	toolbar: {
		gap: 20,
		paddingHorizontal: SCREEN_PADDING,
		paddingTop: 12,
		paddingBottom: 20,
	},
	topBar: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: 16,
	},
	search: {
		width: 211,
	},
	viewRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	addTaskButton: {
		width: 'auto',
		paddingVertical: 8,
		paddingHorizontal: 14,
		borderRadius: 6,
	},
	listContent: {
		paddingHorizontal: SCREEN_PADDING,
		paddingBottom: SCREEN_PADDING,
	},
});
