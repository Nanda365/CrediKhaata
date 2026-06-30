import { forwardRef } from "react";
const Input = forwardRef(function Input(
  { label, error, className = "", ...props },
  ref,
) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted dark:text-gray-400">
        {label}
      </span>
      <input
        ref={ref}
        className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm font-medium text-ink outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-white/10 dark:bg-night-input dark:text-white ${error ? "border-red-400 focus:border-red-500 focus:ring-red-100" : ""} ${className}`}
        {...props}
      />
      {error && (
        <span className="mt-1.5 block text-xs font-semibold text-red-700 dark:text-red-400">
          {error}
        </span>
      )}
    </label>
  );
});
export default Input;
