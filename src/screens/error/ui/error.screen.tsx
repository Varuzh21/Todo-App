import type { ErrorBoundaryProps } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, FONTS } from '@/shared/config/theme';
import { Button } from '@/shared/ui/button';

export function ErrorScreen({ error, retry }: ErrorBoundaryProps) {
	return (
		<SafeAreaView style={styles.screen}>
			<View style={styles.texts}>
				<Text role='heading' style={styles.title}>
					Something went wrong
				</Text>
				<Text style={styles.message}>
					{__DEV__ ? error.message : 'Please try again.'}
				</Text>
			</View>
			<Button label='Try Again' onPress={retry} />
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		justifyContent: 'center',
		gap: 32,
		paddingHorizontal: 20,
		backgroundColor: COLORS.background,
	},
	texts: {
		alignItems: 'center',
		gap: 8,
	},
	title: {
		fontFamily: FONTS.galanoMedium,
		fontSize: 20,
		color: COLORS.text,
	},
	message: {
		fontFamily: FONTS.galanoRegular,
		fontSize: 14,
		textAlign: 'center',
		color: COLORS.textSecondary,
	},
});
