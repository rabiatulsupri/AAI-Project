import { ErrorText } from "./error-text";

const FORMAT_OPTIONS = ["In person", "Online"] as const;

export function FormatRadioCards({
  error,
  defaultValue,
}: {
  error?: string;
  defaultValue?: string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-800">
        Format
        <span aria-hidden="true" className="ml-0.5 text-red-600">
          *
        </span>
      </legend>
      <div className="mt-1.5 grid grid-cols-2 gap-3">
        {FORMAT_OPTIONS.map((option) => (
          <label
            key={option}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 has-[:checked]:border-teal-600 has-[:checked]:bg-emerald-50"
          >
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name="format"
                value={option}
                required
                defaultChecked={defaultValue === option}
                className="h-4 w-4 accent-teal-700"
              />
              {option}
            </span>
          </label>
        ))}
      </div>
      {error ? <ErrorText>{error}</ErrorText> : null}
    </fieldset>
  );
}
