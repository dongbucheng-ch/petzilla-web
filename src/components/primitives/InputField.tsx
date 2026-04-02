interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

export function InputField({ label, helperText, errorText, id, ...props }: InputFieldProps) {
  const inputId = id ?? `field-${label}`;

  return (
    <label htmlFor={inputId} className="grid gap-2 text-sm">
      <span className="font-medium text-[var(--color-text)]">{label}</span>
      <input
        id={inputId}
        className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white px-3 text-[var(--color-text)] outline-none transition focus:border-[var(--color-info)]"
        {...props}
      />
      {errorText ? (
        <span className="text-xs text-[var(--color-error)]">{errorText}</span>
      ) : helperText ? (
        <span className="text-xs text-[var(--color-text-muted)]">{helperText}</span>
      ) : null}
    </label>
  );
}
