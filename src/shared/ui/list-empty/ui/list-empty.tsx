import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONTS, PALETTE } from '@/shared/config/theme';

interface ListEmptyProps {
	isPending: boolean;
	message: string;
}

export function ListEmpty({ isPending, message }: ListEmptyProps) {
	return (
		<View style={styles.container}>
			{isPending ? (
				<ActivityIndicator color={PALETTE.primary} />
			) : (
				<Text style={styles.message}>{message}</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	message: {
		fontFamily: FONTS.galanoRegular,
		fontSize: 14,
		textAlign: 'center',
		color: COLORS.textSecondary,
	},
});
