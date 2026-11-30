import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SignInForm } from '@/features/auth';
import { COLORS } from '@/shared/config/theme';
import { Logo } from '@/shared/ui/logo';

const LOGO_SIZE = 50;

export function SignInScreen() {
	return (
		<SafeAreaView style={styles.screen}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.content}
				alwaysBounceVertical={false}
				keyboardShouldPersistTaps='handled'
				keyboardDismissMode='on-drag'
				automaticallyAdjustKeyboardInsets
			>
				<View style={styles.body}>
					<Logo orientation='horizontal' iconSize={LOGO_SIZE} />
					<SignInForm />
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	scroll: {
		flex: 1,
	},
	content: {
		flexGrow: 1,
		paddingHorizontal: 20,
	},
	body: {
		gap: 40,
		paddingTop: 80,
	},
});
