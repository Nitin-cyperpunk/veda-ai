import type { UseFormReturn } from "react-hook-form";

import { FileUpload } from "@/components/assignment/file-upload";
import { QuestionTypesSelector } from "@/components/assignment/question-types-selector";
import { FormSection } from "@/components/form/form-section";
import { FormTextField } from "@/components/form/form-text-field";
import { FormTextareaField } from "@/components/form/form-textarea-field";
import { Button } from "@/components/ui/button";
import type { CreateAssignmentFormValues } from "@/types/assignment";

interface AssignmentFormProps {
  form: UseFormReturn<CreateAssignmentFormValues>;
  selectedFile: File | null;
  isSubmitting?: boolean;
  onFileChange: (file: File | null) => void;
  onSubmit: (values: CreateAssignmentFormValues) => void;
  onReset?: () => void;
}

export function AssignmentForm({
  form,
  selectedFile,
  isSubmitting = false,
  onFileChange,
  onSubmit,
  onReset,
}: AssignmentFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
      noValidate
    >
      <FormSection
        title="School Details"
        description="Information about the school for the question paper header"
      >
        <FormTextField
          id="schoolName"
          label="School Name"
          registration={register("schoolName")}
          error={errors.schoolName}
          placeholder="e.g. Delhi Public School"
          required
        />

        <FormTextField
          id="schoolAddress"
          label="School Address"
          registration={register("schoolAddress")}
          error={errors.schoolAddress}
          placeholder="Full school address"
          required
        />
      </FormSection>

      <FormSection
        title="Assignment Details"
        description="Core details for the assignment"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextField
            id="class"
            label="Class"
            registration={register("class")}
            error={errors.class}
            placeholder="e.g. 10-A"
            required
          />

          <FormTextField
            id="subject"
            label="Subject"
            registration={register("subject")}
            error={errors.subject}
            placeholder="e.g. Mathematics"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextField
            id="dueDate"
            label="Due Date"
            type="date"
            registration={register("dueDate")}
            error={errors.dueDate}
            required
          />

          <FormTextField
            id="duration"
            label="Duration (minutes)"
            type="number"
            registration={register("duration", { valueAsNumber: true })}
            error={errors.duration}
            hint="Exam duration in minutes"
            min={1}
            max={480}
            required
          />
        </div>
      </FormSection>

      <FormSection
        title="Question Configuration"
        description="Define marks, count, and question formats"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextField
            id="totalMarks"
            label="Total Marks"
            type="number"
            registration={register("totalMarks", { valueAsNumber: true })}
            error={errors.totalMarks}
            min={1}
            max={1000}
            required
          />

          <FormTextField
            id="questionCount"
            label="Question Count"
            type="number"
            registration={register("questionCount", { valueAsNumber: true })}
            error={errors.questionCount}
            min={1}
            max={100}
            required
          />
        </div>

        <QuestionTypesSelector
          control={control}
          errorMessage={errors.questionTypes?.message}
        />
      </FormSection>

      <FormSection title="Additional Information">
        <FormTextareaField
          id="additionalInstructions"
          label="Additional Instructions"
          registration={register("additionalInstructions")}
          error={errors.additionalInstructions}
          placeholder="Any special instructions for students or question generation"
          hint="Optional. Maximum 2000 characters."
        />

        <FileUpload file={selectedFile} onFileChange={onFileChange} />
      </FormSection>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {onReset ? (
          <Button type="button" variant="outline" onClick={onReset}>
            Clear Form
          </Button>
        ) : null}
        <Button type="submit" disabled={isSubmitting} className="sm:min-w-40">
          {isSubmitting ? "Saving..." : "Save Assignment"}
        </Button>
      </div>
    </form>
  );
}
