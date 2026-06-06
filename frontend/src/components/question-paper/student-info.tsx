import type { StudentInfo } from "@/types/question-paper";

interface StudentInfoProps {
  student: StudentInfo;
}

export function StudentInfoPanel({ student }: StudentInfoProps) {
  return (
    <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-3">
      <InfoField label="Name" value={student.name} />
      <InfoField label="Roll Number" value={student.rollNumber} />
      <InfoField label="Class" value={student.className} />
    </div>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase text-muted-foreground">
        {label}
      </p>
      <p className="border-b border-dashed pb-1 text-sm">{value || "—"}</p>
    </div>
  );
}
