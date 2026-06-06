import { GoogleGenerativeAI } from "@google/generative-ai";

import { env } from "../config/env.js";
import type { GeneratedPaper } from "../types/assignment.types.js";
import type { GeminiAssessmentInput } from "../types/gemini.types.js";
import {
  toGeneratedPaper,
  validateGeminiAssessmentResponse,
} from "../utils/parser.js";
import { buildAssessmentPrompt } from "./prompt-builder.js";

export class GeminiService {
  private client: GoogleGenerativeAI;

  constructor() {
    this.client = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  }

  async generateQuestionPaper(
    input: GeminiAssessmentInput,
    _metadata: { durationMinutes: number },
  ): Promise<GeneratedPaper> {
    const prompt = buildAssessmentPrompt(input);
    const model = this.client.getGenerativeModel({ model: env.GEMINI_MODEL });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    });

    const rawText = result.response.text();

    if (!rawText) {
      throw new Error("Gemini returned an empty response");
    }

    const validated = validateGeminiAssessmentResponse(
      rawText,
      input.totalMarks,
    );

    return toGeneratedPaper(validated);
  }
}

export const geminiService = new GeminiService();
