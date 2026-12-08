import { HiChevronDown as ChevronDown } from "react-icons/hi";
import { useId } from "react";
import { twMerge } from "tailwind-merge";

const VARIANT_STYLES = {
  contact:
    "h-[53px] rounded-[4px] bg-foreground px-7 text-base text-black placeholder:text-black",
  glass:
    "h-[52px] rounded-[7px] border border-white/70 bg-transparent px-4 text-[18px] text-white focus:border-brand-primary",
  popup:
    "h-[44px] rounded-[5px] border border-black/20 bg-transparent px-3 text-sm text-black transition-colors focus:border-brand-primary",
  pricing:
    "h-12 rounded-[5px] border border-gray-300 bg-foreground px-4 text-sm text-black transition-colors focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/20",
  newsletter:
    "h-[40px] min-w-0 flex-1 rounded-full bg-transparent px-4 text-xs text-black placeholder:text-gray-400 sm:h-[70px] sm:px-8 sm:text-lg",
};

export function FormField({
  id,
  name,
  label,
  type = "text",
  options = [],
  autoComplete,
  required = false,
  disabled = false,
  error,
  variant = "contact",
  className = "",
  labelClassName = "sr-only",
  wrapperClassName = "",
  defaultValue,
  value,
  onChange,
  placeholder,
  rows,
  fullWidth: _fullWidth,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined;
  const variantClassName =
    VARIANT_STYLES[variant] || VARIANT_STYLES.contact;
  const fieldClassName = twMerge(
    "w-full transition disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
    variantClassName,
    className,
  );

  const nativeProps = {
    ...props,
    id: fieldId,
    name,
    required,
    disabled,
  };

  if (error) nativeProps["aria-invalid"] = "true";
  else if (ariaInvalid !== undefined) nativeProps["aria-invalid"] = ariaInvalid;
  if (describedBy) nativeProps["aria-describedby"] = describedBy;

  if (value !== undefined) nativeProps.value = value;
  else if (defaultValue !== undefined) nativeProps.defaultValue = defaultValue;
  if (onChange) nativeProps.onChange = onChange;

  const labelElement = (
    <label htmlFor={fieldId} className={labelClassName}>
      {label}
    </label>
  );

  const errorElement = error ? (
    <p id={errorId} className="mt-1 text-sm text-red-700">
      {error}
    </p>
  ) : null;

  if (type === "textarea") {
    return (
      <div className={wrapperClassName}>
        {labelElement}
        <textarea
          {...nativeProps}
          placeholder={placeholder ?? label}
          rows={rows ?? 5}
          className={twMerge(fieldClassName, "h-[180px] resize-none py-3 rounded-[6px]")}
        />
        {errorElement}
      </div>
    );
  }

  if (type === "select") {
    return (
      <div className={wrapperClassName}>
        {labelElement}
        <div className="relative">
          <select
            {...nativeProps}
            className={twMerge(
              fieldClassName,
              "cursor-pointer appearance-none pr-10 invalid:text-black/80",
            )}
          >
            <option value="" disabled>
              {placeholder ?? `Select ${label}`}
            </option>
            {options.map((option) => {
              const optionValue =
                typeof option === "string" ? option : option.value;
              const optionLabel =
                typeof option === "string" ? option : option.label;
              return (
                <option key={optionValue} value={optionValue}>
                  {optionLabel}
                </option>
              );
            })}
          </select>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black"
          />
        </div>
        {errorElement}
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      {labelElement}
      <input
        {...nativeProps}
        type={type}
        placeholder={placeholder ?? label}
        autoComplete={autoComplete}
        className={fieldClassName}
      />
      {errorElement}
    </div>
  );
}
