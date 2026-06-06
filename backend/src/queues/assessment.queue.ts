import { Queue } from "bullmq";

import { getRedisConnectionOptions } from "../config/redis.js";
import type { AssessmentJobData } from "../types/assignment.types.js";
import type { EnqueueAssessmentResult } from "../types/assessment.types.js";
import {
  ASSESSMENT_JOB_NAME,
  ASSESSMENT_QUEUE_NAME,
} from "../types/assessment.types.js";

export { ASSESSMENT_JOB_NAME, ASSESSMENT_QUEUE_NAME };

export const assessmentQueue = new Queue<AssessmentJobData>(
  ASSESSMENT_QUEUE_NAME,
  {
    connection: getRedisConnectionOptions(),
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 3000,
      },
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  },
);

function buildJobId(assignmentId: string) {
  return `assessment-${assignmentId}`;
}

export async function enqueueAssessmentJob(
  assignmentId: string,
  options: { replaceExisting?: boolean } = {},
): Promise<EnqueueAssessmentResult> {
  const jobId = buildJobId(assignmentId);

  if (options.replaceExisting) {
    const existingJob = await assessmentQueue.getJob(jobId);

    if (existingJob) {
      await existingJob.remove();
    }
  }

  const job = await assessmentQueue.add(
    ASSESSMENT_JOB_NAME,
    { assignmentId },
    { jobId },
  );

  if (!job.id) {
    throw new Error("Failed to create assessment job");
  }

  return {
    jobId: job.id,
    assignmentId,
  };
}

export async function getAssessmentJobStatus(assignmentId: string) {
  const job = await assessmentQueue.getJob(buildJobId(assignmentId));

  if (!job) {
    return null;
  }

  const state = await job.getState();

  return {
    jobId: job.id,
    state,
    attemptsMade: job.attemptsMade,
    failedReason: job.failedReason,
  };
}
