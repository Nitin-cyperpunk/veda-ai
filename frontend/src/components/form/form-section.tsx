import { cn } from "@/lib/utils";

interface FormSectionProps {
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}

export function FormSection({
  title,
  description,
  className,
  children,
}: FormSectionProps) {
  return (
    <fieldset className={cn("space-y-4", className)}>
      <legend className="w-full space-y-1">
        <span className="text-base font-semibold tracking-tight">{title}</span>
        {description ? (
          <p className="text-sm font-normal text-muted-foreground">
            {description}
          </p>
        ) : null}
      </legend>
      {children}
    </fieldset>
  );
}
