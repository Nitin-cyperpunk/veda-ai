import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

import { Input } from "@/components/ui/input";

import { FormField, getFieldAriaProps } from "./form-field";

interface FormTextFieldProps {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  hint?: string;
  required?: boolean;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  min?: number;
  max?: number;
}

export function FormTextField({
  id,
  label,
  registration,
  error,
  hint,
  required,
  type = "text",
  placeholder,
  min,
  max,
}: FormTextFieldProps) {
  return (
    <FormField
      id={id}
      label={label}
      error={error?.message}
      hint={hint}
      required={required}
    >
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        min={min}
        max={max}
        {...getFieldAriaProps(id, error?.message, hint)}
        {...registration}
      />
    </FormField>
  );
}
