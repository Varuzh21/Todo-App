type SessionExpiredListener = () => void;

const listeners = new Set<SessionExpiredListener>();

export function subscribeToSessionExpiry(listener: SessionExpiredListener) {
	listeners.add(listener);

	return () => {
		listeners.delete(listener);
	};
}
