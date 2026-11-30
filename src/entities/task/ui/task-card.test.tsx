import { render, screen, userEvent } from '@testing-library/react-native';

import { TaskCard } from './task-card';

describe('TaskCard', () => {
	it('exposes the task as a checkbox with its completed state', async () => {
		await render(<TaskCard title='Buy milk' isCompleted />);

		expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeChecked();
	});

	it('calls onPress when tapped', async () => {
		const user = userEvent.setup();
		const handlePress = jest.fn();

		await render(
			<TaskCard title='Buy milk' isCompleted={false} onPress={handlePress} />,
		);
		await user.press(screen.getByRole('checkbox', { name: 'Buy milk' }));

		expect(handlePress).toHaveBeenCalledTimes(1);
	});

	it('is disabled without an onPress handler', async () => {
		await render(<TaskCard title='Buy milk' isCompleted={false} />);

		expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeDisabled();
	});
});
