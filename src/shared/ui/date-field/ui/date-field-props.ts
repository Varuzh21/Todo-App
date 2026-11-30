export type DateFieldProps = {
	label: string;
	value: Date;
	onChange: (date: Date) => void;
	isDisabled?: boolean;
	maximumDate?: Date;
};
