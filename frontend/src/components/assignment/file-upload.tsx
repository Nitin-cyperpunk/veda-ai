import { Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  accept?: string;
  error?: string;
}

export function FileUpload({
  file,
  onFileChange,
  accept = ".pdf,.doc,.docx,.txt",
  error,
}: FileUploadProps) {
  const inputId = "reference-file-upload";
  const hintId = "reference-file-hint";
  const errorId = "reference-file-error";

  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>Reference Material</Label>

      <div
        className={cn(
          "rounded-lg border border-dashed p-4",
          error ? "border-destructive" : "border-border",
        )}
      >
        <div className="flex items-start gap-3">
          <Upload
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            aria-hidden
          />

          <div className="flex-1 space-y-2">
            <Input
              id={inputId}
              type="file"
              accept={accept}
              aria-describedby={`${hintId}${error ? ` ${errorId}` : ""}`}
              aria-invalid={Boolean(error)}
              onChange={(event) =>
                onFileChange(event.target.files?.[0] ?? null)
              }
            />

            <p id={hintId} className="text-xs text-muted-foreground">
              {file
                ? `Selected: ${file.name}`
                : "Upload a PDF, Word, or text document (optional)"}
            </p>

            {file ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onFileChange(null)}
              >
                <X className="size-3.5" />
                Remove file
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
