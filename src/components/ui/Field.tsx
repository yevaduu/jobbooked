import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes, forwardRef } from "react";

interface FieldShell {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  /** Explicit control id. When omitted, a deterministic id is generated with useId(). */
  id?: string;
}

function describedBy(id: string, error?: string, hint?: string) {
  const parts: string[] = [];
  if (hint) parts.push(`${id}-hint`);
  if (error) parts.push(`${id}-error`);
  return parts.length ? parts.join(" ") : undefined;
}

export interface TextFieldProps extends FieldShell, Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, hint, required, id, className = "", ...inputRest },
  ref,
) {
  const auto = useId();
  const resolvedId = id ?? auto;
  return (
    <div className={className}>
      <label className="label" htmlFor={resolvedId}>
        {label}
        {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <input
        ref={ref}
        id={resolvedId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(resolvedId, error, hint)}
        className={`input ${error ? "input-error" : ""}`}
        {...inputRest}
      />
      {hint && !error && <p id={`${resolvedId}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${resolvedId}-error`} className="field-error" role="alert">
          <span aria-hidden="true">✕</span> {error}
        </p>
      )}
    </div>
  );
});

export interface TextAreaProps extends FieldShell, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {}

export function TextArea({ label, error, hint, required, id, className = "", rows = 4, ...rest }: TextAreaProps) {
  const auto = useId();
  const resolvedId = id ?? auto;
  return (
    <div className={className}>
      <label className="label" htmlFor={resolvedId}>
        {label}
        {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={resolvedId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(resolvedId, error, hint)}
        className={`input resize-y ${error ? "input-error" : ""}`}
        {...rest}
      />
      {hint && !error && <p id={`${resolvedId}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${resolvedId}-error`} className="field-error" role="alert">
          <span aria-hidden="true">✕</span> {error}
        </p>
      )}
    </div>
  );
}

export interface SelectProps extends FieldShell, Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {}

export function Select({ label, error, hint, required, id, className = "", children, ...rest }: SelectProps) {
  const auto = useId();
  const resolvedId = id ?? auto;
  return (
    <div className={className}>
      <label className="label" htmlFor={resolvedId}>{label}{required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}</label>
      <select
        id={resolvedId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(resolvedId, error, hint)}
        className={`input ${error ? "input-error" : ""}`}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <p id={`${resolvedId}-error`} className="field-error" role="alert">
          <span aria-hidden="true">✕</span> {error}
        </p>
      )}
    </div>
  );
}
