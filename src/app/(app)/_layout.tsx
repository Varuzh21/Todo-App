import { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { COLORS } from '@/shared/config/theme';

export const unstable_settings = {
	anchor: '(tabs)',
};

export default function AppLayout() {
	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Screen name='(tabs)' />
			<Stack.Screen
				name='create-task'
				options={{
					presentation: 'formSheet',
					sheetAllowedDetents: 'fitToContents',
					sheetGrabberVisible: true,
					sheetCornerRadius: Platform.OS === 'android' ? 24 : undefined,
					contentStyle: { backgroundColor: COLORS.background },
				}}
			/>
		</Stack>
	);
}
