import type { QuestionSection } from "@/types/question-paper";

import { QuestionItem } from "./question-item";

interface SectionCardProps {
  section: QuestionSection;
}

export function SectionCard({ section }: SectionCardProps) {
  return (
    <section className="rounded-lg border p-6">
      <h2 className="text-lg font-semibold">{section.title}</h2>
      {section.instructions ? (
        <p className="mt-2 text-sm text-muted-foreground">
          {section.instructions}
        </p>
      ) : null}
      <div className="mt-4 space-y-4">
        {section.questions.map((question) => (
          <QuestionItem key={question.id} question={question} />
        ))}
      </div>
    </section>
  );
}
