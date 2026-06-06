import { Clock, FileText } from "lucide-react";

import type { QuestionPaper } from "@/types/question-paper";

interface PaperHeaderProps {
  paper: QuestionPaper;
}

export function PaperHeader({ paper }: PaperHeaderProps) {
  return (
    <header className="border-b pb-6 text-center">
      <div className="mb-2 flex items-center justify-center gap-2 text-muted-foreground">
        <FileText className="size-4" />
        <span className="text-sm uppercase tracking-wide">Question Paper</span>
      </div>
      <h1 className="text-2xl font-bold">{paper.title}</h1>
      <div className="mt-4 flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <span>Total Marks: {paper.totalMarks}</span>
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" />
          {paper.durationMinutes} minutes
        </span>
      </div>
    </header>
  );
}
