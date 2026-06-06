import {
  geminiAssessmentResponseSchema,
  type ValidatedAssessment,
} from "../types/gemini.types.js";
import type { GeneratedPaper, DifficultyLevel } from "../types/assignment.types.js";
import { ValidationError } from "./errors.js";

export function extractJsonFromText(text: string): string {
  const fencedMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);

  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }

  const objectMatch = text.match(/\{[\s\S]*\}/);

  if (objectMatch?.[0]) {
    return objectMatch[0].trim();
  }

  return text.trim();
}

export function validateGeminiAssessmentResponse(
  rawText: string,
  expectedTotalMarks: number,
): ValidatedAssessment {
  let parsed: unknown;

  try {
    parsed = JSON.parse(extractJsonFromText(rawText));
  } catch {
    throw new ValidationError("Gemini response is not valid JSON");
  }

  const result = geminiAssessmentResponseSchema.safeParse(parsed);

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    throw new ValidationError(`Invalid assessment structure: ${message}`);
  }

  const actualTotalMarks = result.data.sections.reduce(
    (sectionTotal, section) =>
      sectionTotal +
      section.questions.reduce(
        (questionTotal, question) => questionTotal + question.marks,
        0,
      ),
    0,
  );

  if (actualTotalMarks !== expectedTotalMarks) {
    throw new ValidationError(
      `Total marks mismatch: expected ${expectedTotalMarks}, received ${actualTotalMarks}`,
    );
  }

  return {
    totalMarks: actualTotalMarks,
    sections: result.data.sections.map((section) => ({
      title: section.title,
      instruction: section.instruction,
      questions: section.questions.map((question) => ({
        text: question.text,
        difficulty: question.difficulty,
        marks: question.marks,
        answer: question.answer,
      })),
    })),
  };
}

export function toGeneratedPaper(
  assessment: ValidatedAssessment,
): GeneratedPaper {
  return {
    sections: assessment.sections.map((section) => ({
      title: section.title,
      instruction: section.instruction,
      questions: section.questions.map((question) => ({
        text: question.text,
        difficulty: question.difficulty as DifficultyLevel,
        marks: question.marks,
        answer: question.answer,
      })),
    })),
  };
}
