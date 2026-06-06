import type { GeminiAssessmentInput } from "../types/gemini.types.js";

export function buildAssessmentPrompt(input: GeminiAssessmentInput): string {
  const questionTypesList = input.questionTypes.join(", ");
  const instructions = input.instructions?.trim()
    ? `\nAdditional instructions: ${input.instructions.trim()}`
    : "";

  return `
You are an expert exam paper generator for Indian schools.

Return valid JSON only. Do not include markdown fences or explanatory text.

Subject: ${input.subject}
Class: ${input.className}
Total marks: ${input.totalMarks}
Question types to use: ${questionTypesList}${instructions}

Return JSON with this exact shape:
{
  "sections": [
    {
      "title": "string",
      "instruction": "string",
      "questions": [
        {
          "text": "string",
          "difficulty": "easy | medium | hard",
          "marks": 0
        }
      ]
    }
  ]
}

Rules:
- The sum of all question marks must equal ${input.totalMarks}.
- Use only the provided question types when writing questions.
- Assign realistic difficulty levels per question.
- Group questions into clear sections with helpful instructions.
- Do not include any keys outside the schema above.
`.trim();
}
