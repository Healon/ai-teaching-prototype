import { TextField, type TextFieldProps } from './TextField';
export function DateField(props: Omit<TextFieldProps,'type'>) { return <TextField {...props} type="date"/>; }
