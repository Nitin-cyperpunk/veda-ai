import type { Job } from "bullmq";
import { Worker } from "bullmq";

import { connectMongo, disconnectMongo } from "../config/mongo.js";
import { getRedisConnectionOptions } from "../config/redis.js";
import { ASSESSMENT_QUEUE_NAME } from "../queues/assessment.queue.js";
import { assessmentService } from "../services/assessment.service.js";
import { assignmentService } from "../services/assignment.service.js";
import {
  emitAssignmentCompleted,
  emitAssignmentFailed,
  emitAssignmentProcessing,
} from "../socket/socket.js";
import type { AssessmentJobData } from "../types/assignment.types.js";

async function processAssessmentJob(job: Job<AssessmentJobData>) {
  const { assignmentId } = job.data;

  emitAssignmentProcessing({
    assignmentId,
    message: "Generating question paper",
  });

  const assignment = await assessmentService.generateForAssignment(assignmentId);

  emitAssignmentCompleted({
    assignmentId,
    assignment,
  });

  return assignment;
}

async function startWorker() {
  await connectMongo();

  const worker = new Worker<AssessmentJobData>(
    ASSESSMENT_QUEUE_NAME,
    processAssessmentJob,
    {
      connection: getRedisConnectionOptions(),
      concurrency: 2,
    },
  );

  worker.on("completed", (job) => {
    console.log(`Assessment job completed: ${job.id}`);
  });

  worker.on("failed", async (job, error) => {
    if (!job?.data.assignmentId) {
      return;
    }

    const message = error.message || "Assessment generation failed";

    await assignmentService.markFailed(job.data.assignmentId);

    emitAssignmentFailed({
      assignmentId: job.data.assignmentId,
      message,
    });
  });

  console.log("Assessment worker listening on queue:", ASSESSMENT_QUEUE_NAME);

  const shutdown = async () => {
    console.log("Closing assessment worker...");
    await worker.close();
    await disconnectMongo();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

startWorker().catch((error) => {
  console.error("Failed to start assessment worker:", error);
  process.exit(1);
});
