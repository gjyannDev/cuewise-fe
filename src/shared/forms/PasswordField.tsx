import type { ReactNode } from "react";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";
import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

type PasswordFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  autoComplete?: string;
  register: UseFormRegister<TFieldValues>;
  registerOptions?: RegisterOptions<TFieldValues, Path<TFieldValues>>;
  error?: string;
  /** Help shown under the input while there is no error (the error takes its place). */
  description?: ReactNode;
  disabled?: boolean;
};

export function PasswordField<TFieldValues extends FieldValues>({
  name,
  label,
  placeholder,
  autoComplete,
  register,
  registerOptions,
  error,
  description,
  disabled,
}: PasswordFieldProps<TFieldValues>) {
  const descriptionId = description && !error ? `${name}-description` : undefined;
  return (
    <Field className="flex flex-col gap-1">
      {label && (
        <FieldLabel
          htmlFor={name}
          className="text-sm font-display font-bold text-black-secondary"
        >
          {label}
        </FieldLabel>
      )}
      <PasswordInput
        id={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="placeholder:text-sm placeholder:text-placeholder"
        disabled={disabled}
        aria-describedby={descriptionId}
        {...register(name, registerOptions)}
      />
      {descriptionId && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  );
}
