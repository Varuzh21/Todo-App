import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useUserId } from '@/entities/session';
import { SignOutButton } from '@/features/auth';
import { EditProfileForm } from '@/features/edit-profile';
import { COLORS, PALETTE } from '@/shared/config/theme';
import { useStatusBar } from '@/shared/lib/status-bar';
import { Button } from '@/shared/ui/button';

import { useProfile } from '../model/use-profile';
import { EmptyState } from './empty-state';
import { ProfileHeader } from './profile-header';

const SCREEN_PADDING = 20;

export function ProfileScreen() {
	const userId = useUserId();
	const insets = useSafeAreaInsets();

	const [isEditing, setIsEditing] = useState(false);

	const { profile, isPending, isError, reloadProfile } = useProfile(userId);

	useStatusBar('light');

	function startEditing() {
		setIsEditing(true);
	}

	function stopEditing() {
		setIsEditing(false);
	}

	return (
		<View style={styles.screen}>
			<ProfileHeader imageUrl={profile?.imageUrl ?? null} />

			<ScrollView
				style={styles.form}
				contentContainerStyle={styles.scrollContent}
				alwaysBounceVertical={false}
				keyboardShouldPersistTaps='handled'
				automaticallyAdjustKeyboardInsets
				showsVerticalScrollIndicator={false}
			>
				<View
					style={[
						styles.content,
						{
							paddingLeft: insets.left + SCREEN_PADDING,
							paddingRight: insets.right + SCREEN_PADDING,
						},
					]}
				>
					<View>
						{isPending && <ActivityIndicator color={PALETTE.primary} />}

						{isError && !profile && (
							<View style={styles.error}>
								<EmptyState message="Couldn't load your profile" />
								<Button label='Try Again' onPress={reloadProfile} />
							</View>
						)}

						{profile && (
							<EditProfileForm
								userId={userId}
								profile={profile}
								isEditing={isEditing}
								onEdit={startEditing}
								onSaved={stopEditing}
							/>
						)}
					</View>

					{!isEditing && <SignOutButton />}
				</View>
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	form: {
		flex: 1,
	},
	scrollContent: {
		flexGrow: 1,
	},
	content: {
		flex: 1,
		justifyContent: 'space-between',
		gap: 32,
		paddingVertical: 24,
	},
	error: {
		gap: 20,
	},
});
