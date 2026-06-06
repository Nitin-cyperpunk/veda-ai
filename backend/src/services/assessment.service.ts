import { Assignment, type IAssignmentDocument } from "../models/Assignment.js";
import { geminiService } from "./gemini.service.js";
import { assignmentService } from "./assignment.service.js";
import type { GeminiAssessmentInput } from "../types/gemini.types.js";
import { NotFoundError } from "../utils/errors.js";

export class AssessmentService {
  async generateForAssignment(assignmentId: string) {
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      throw new NotFoundError("Assignment not found");
    }

    await assignmentService.markProcessing(assignmentId);

    const input = this.toGeminiInput(assignment);
    const generatedPaper = await geminiService.generateQuestionPaper(input, {
      durationMinutes: assignment.duration,
    });

    return assignmentService.saveGeneratedPaper(assignmentId, generatedPaper);
  }

  private toGeminiInput(assignment: IAssignmentDocument): GeminiAssessmentInput {
    return {
      subject: assignment.subject,
      className: assignment.className,
      totalMarks: assignment.totalMarks,
      questionTypes: assignment.questionTypes,
      instructions: assignment.instructions,
    };
  }
}

export const assessmentService = new AssessmentService();
