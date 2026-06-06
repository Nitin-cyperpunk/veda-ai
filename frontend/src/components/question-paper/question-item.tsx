import type { Question } from "@/types/question-paper";

interface QuestionItemProps {
  question: Question;
}

export function QuestionItem({ question }: QuestionItemProps) {
  return (
    <article className="flex gap-4 border-t pt-4 first:border-t-0 first:pt-0">
      <span className="min-w-8 font-semibold">Q{question.number}.</span>
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm leading-relaxed">{question.text}</p>
          <span className="shrink-0 text-sm text-muted-foreground">
            [{question.marks} marks]
          </span>
        </div>
        {question.options?.length ? (
          <ul className="ml-4 list-[upper-alpha] space-y-1 text-sm">
            {question.options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
