import { TextField } from './TextField';
export function DateControl({
  label,
  value,
  onChange,
  errorText,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  errorText?: string;
}) {
  return (
    <TextField
      label={label}
      value={value}
      onChangeText={onChange}
      errorText={errorText}
      placeholder="YYYY-MM-DD"
      autoCapitalize="none"
    />
  );
}
