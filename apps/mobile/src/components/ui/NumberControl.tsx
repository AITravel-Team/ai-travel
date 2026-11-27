import { TextField } from './TextField';
export function NumberControl({
  label,
  rawValue,
  onChange,
  errorText,
  unitLabel,
}: {
  label: string;
  rawValue: string;
  onChange: (v: string) => void;
  errorText?: string;
  unitLabel?: string;
}) {
  return (
    <TextField
      label={label}
      value={rawValue}
      onChangeText={onChange}
      keyboardType="number-pad"
      errorText={errorText}
      helperText={unitLabel}
    />
  );
}
