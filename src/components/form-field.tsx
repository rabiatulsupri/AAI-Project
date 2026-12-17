import { ErrorText } from "./error-text";

type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  helper?: string;
  error?: string;
  defaultValue?: string;
  multiline?: boolean;
  rows?: number;
};

export function FormField({
  id,
  name,
  label,
  required = false,
  type = "text",
  placeholder,
  helper,
  error,
  defaultValue,
  multiline = false,
  rows = 4,
}: FormFieldProps) {
  const inputClasses = [
    "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900",
    "placeholder:text-slate-400",
    "focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20",
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
      : "border-slate-300",
  ].join(" ");

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-red-600">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-slate-400">
            Optional
          </span>
        )}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={inputClasses}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          required={required}
          aria-invalid={error ? true : undefined}
          className={inputClasses}
        />
      )}
      {helper ? (
        <p className="mt-1 text-xs text-slate-500">{helper}</p>
      ) : null}
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  );
}
