"use client";

import type { Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  QUESTION_TYPE_OPTIONS,
  type CreateAssignmentFormValues,
  type QuestionType,
} from "@/types/assignment";

interface QuestionTypesSelectorProps {
  control: Control<CreateAssignmentFormValues>;
  errorMessage?: string;
}

export function QuestionTypesSelector({
  control,
  errorMessage,
}: QuestionTypesSelectorProps) {
  const errorId = "questionTypes-error";

  return (
    <div className="space-y-3">
      <div>
        <p id="questionTypes-label" className="text-sm font-medium">
          Question Types
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
          <span className="sr-only"> (required)</span>
        </p>
        <p id="questionTypes-hint" className="text-xs text-muted-foreground">
          Select one or more question formats to include
        </p>
      </div>

      <Controller
        name="questionTypes"
        control={control}
        render={({ field }) => {
          const selectedTypes = field.value ?? [];

          const toggleType = (type: QuestionType, checked: boolean) => {
            const nextValue = checked
              ? [...selectedTypes, type]
              : selectedTypes.filter((item) => item !== type);

            field.onChange(nextValue);
          };

          return (
            <div
              role="group"
              aria-labelledby="questionTypes-label"
              aria-describedby={
                errorMessage
                  ? `${errorId} questionTypes-hint`
                  : "questionTypes-hint"
              }
              aria-invalid={Boolean(errorMessage)}
              className="grid gap-3 sm:grid-cols-2"
            >
              {QUESTION_TYPE_OPTIONS.map((option) => {
                const checkboxId = `question-type-${option.value}`;
                const isChecked = selectedTypes.includes(option.value);

                return (
                  <div
                    key={option.value}
                    className={cn(
                      "flex items-start gap-3 rounded-lg border p-3 transition-colors",
                      isChecked
                        ? "border-primary bg-primary/5"
                        : "border-border",
                    )}
                  >
                    <Checkbox
                      id={checkboxId}
                      checked={isChecked}
                      onCheckedChange={(checked) =>
                        toggleType(option.value, checked === true)
                      }
                      aria-invalid={Boolean(errorMessage)}
                    />
                    <Label
                      htmlFor={checkboxId}
                      className="cursor-pointer font-normal leading-snug"
                    >
                      {option.label}
                    </Label>
                  </div>
                );
              })}
            </div>
          );
        }}
      />

      {errorMessage ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
