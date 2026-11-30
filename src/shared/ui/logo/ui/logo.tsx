import { StyleSheet, Text, View, type ViewProps } from 'react-native';

import { FONTS, PALETTE } from '@/shared/config/theme';
import { LogoIcon } from '@/shared/ui/icons';

const DEFAULT_ICON_SIZE = 77;

interface LogoProps extends ViewProps {
	orientation?: 'vertical' | 'horizontal';
	iconSize?: number;
}

export function Logo({
	orientation = 'vertical',
	iconSize = DEFAULT_ICON_SIZE,
	style,
	...props
}: LogoProps) {
	const isHorizontal = orientation === 'horizontal';

	return (
		<View
			style={[
				styles.container,
				isHorizontal ? styles.horizontal : styles.vertical,
				style,
			]}
			{...props}
		>
			<LogoIcon width={iconSize} height={iconSize} />
			<Text style={styles.title}>ToDo</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
	},
	vertical: {
		gap: 14,
	},
	horizontal: {
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 8,
	},
	title: {
		fontFamily: FONTS.galanoSemiBold,
		fontSize: 20,
		color: PALETTE.primary,
	},
});
