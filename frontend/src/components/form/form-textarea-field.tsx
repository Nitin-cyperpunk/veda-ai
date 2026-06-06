import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";

import { FormField, getFieldAriaProps } from "./form-field";

interface FormTextareaFieldProps {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  hint?: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
}

export function FormTextareaField({
  id,
  label,
  registration,
  error,
  hint,
  required,
  placeholder,
  rows = 4,
}: FormTextareaFieldProps) {
  return (
    <FormField
      id={id}
      label={label}
      error={error?.message}
      hint={hint}
      required={required}
    >
      <Textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        {...getFieldAriaProps(id, error?.message, hint)}
        {...registration}
      />
    </FormField>
  );
}
