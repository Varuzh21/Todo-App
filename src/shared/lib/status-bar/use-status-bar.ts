import { useFocusEffect } from 'expo-router';
import { StatusBar, type StatusBarStyle } from 'expo-status-bar';
import { useCallback } from 'react';

const APP_STATUS_BAR_STYLE: StatusBarStyle = 'dark';

export function useStatusBar(style: StatusBarStyle) {
	useFocusEffect(
		useCallback(() => {
			StatusBar.setStyle(style);

			return () => StatusBar.setStyle(APP_STATUS_BAR_STYLE);
		}, [style]),
	);
}
