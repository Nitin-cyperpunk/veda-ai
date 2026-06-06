import { Assignment, type IAssignmentDocument } from "../models/Assignment.js";
import { enqueueAssessmentJob } from "../queues/assessment.queue.js";
import {
  AssignmentStatus,
  type AssignmentStats,
  type CreateAssignmentInput,
  type GeneratedPaper,
} from "../types/assignment.types.js";
import type { EnqueueAssessmentResult } from "../types/assessment.types.js";
import { NotFoundError, ValidationError } from "../utils/errors.js";

function formatAssignment(assignment: IAssignmentDocument) {
  return {
    id: assignment._id.toString(),
    userId: assignment.userId.toString(),
    schoolName: assignment.schoolName,
    schoolAddress: assignment.schoolAddress,
    className: assignment.className,
    subject: assignment.subject,
    dueDate: assignment.dueDate.toISOString(),
    duration: assignment.duration,
    totalMarks: assignment.totalMarks,
    questionCount: assignment.questionCount,
    questionTypes: assignment.questionTypes,
    instructions: assignment.instructions,
    status: assignment.status,
    generatedPaper: assignment.generatedPaper,
    createdAt: assignment.createdAt.toISOString(),
    updatedAt: assignment.updatedAt.toISOString(),
  };
}

export class AssignmentService {
  async create(input: CreateAssignmentInput) {
    const assignment = await Assignment.create({
      ...input,
      userId: input.userId,
      dueDate: new Date(input.dueDate),
      status: AssignmentStatus.PENDING,
    });

    return formatAssignment(assignment);
  }

  async createAndQueue(
    input: CreateAssignmentInput,
  ): Promise<{
    assignment: ReturnType<typeof formatAssignment>;
    queue: EnqueueAssessmentResult;
  }> {
    const assignment = await this.create(input);
    const queue = await enqueueAssessmentJob(assignment.id);

    return { assignment, queue };
  }

  async queueGeneration(
    assignmentId: string,
    options: { replaceExisting?: boolean } = {},
  ): Promise<EnqueueAssessmentResult> {
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      throw new NotFoundError("Assignment not found");
    }

    if (assignment.status === AssignmentStatus.PROCESSING) {
      throw new ValidationError("Assessment generation is already in progress");
    }

    return enqueueAssessmentJob(assignmentId, options);
  }

  async findAll() {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    return assignments.map(formatAssignment);
  }

  async findById(id: string) {
    const assignment = await Assignment.findById(id);

    if (!assignment) {
      return null;
    }

    return formatAssignment(assignment);
  }

  async getStats(): Promise<AssignmentStats> {
    const [total, pending, completed, failed] = await Promise.all([
      Assignment.countDocuments(),
      Assignment.countDocuments({ status: AssignmentStatus.PENDING }),
      Assignment.countDocuments({ status: AssignmentStatus.COMPLETED }),
      Assignment.countDocuments({ status: AssignmentStatus.FAILED }),
    ]);

    return { total, pending, completed, failed };
  }

  async markProcessing(id: string) {
    return Assignment.findByIdAndUpdate(
      id,
      { status: AssignmentStatus.PROCESSING },
      { new: true },
    );
  }

  async markFailed(id: string) {
    return Assignment.findByIdAndUpdate(
      id,
      { status: AssignmentStatus.FAILED },
      { new: true },
    );
  }

  async saveGeneratedPaper(id: string, generatedPaper: GeneratedPaper) {
    const assignment = await Assignment.findByIdAndUpdate(
      id,
      {
        generatedPaper,
        status: AssignmentStatus.COMPLETED,
      },
      { new: true },
    );

    if (!assignment) {
      throw new Error("Assignment not found");
    }

    return formatAssignment(assignment);
  }
}

export const assignmentService = new AssignmentService();
