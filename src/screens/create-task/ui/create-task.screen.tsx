import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CreateTaskPanel } from '@/features/create-task';
import { COLORS } from '@/shared/config/theme';

import { getDefaultDueDate } from '../lib/get-default-due-date';

export function CreateTaskScreen() {
	const router = useRouter();
	const params = useLocalSearchParams();

	function closeSheet() {
		router.back();
	}

	return (
		<View style={styles.content}>
			<CreateTaskPanel
				defaultDueDate={getDefaultDueDate(params)}
				onClose={closeSheet}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	content: {
		paddingHorizontal: 20,
		paddingTop: 32,
		paddingBottom: 24,
		backgroundColor: COLORS.background,
	},
});
