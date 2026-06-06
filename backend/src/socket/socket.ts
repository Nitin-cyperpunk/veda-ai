import type { Server as HttpServer } from "http";
import { createAdapter } from "@socket.io/redis-adapter";
import { Emitter } from "@socket.io/redis-emitter";
import { Server } from "socket.io";

import { env } from "../config/env.js";
import { getRedisClient } from "../config/redis.js";
import type {
  AssignmentCompletedPayload,
  AssignmentFailedPayload,
  AssignmentProcessingPayload,
  AssignmentSocketEvent,
} from "../types/assessment.types.js";
import { ASSIGNMENT_SOCKET_EVENTS } from "../types/assessment.types.js";

const ASSIGNMENT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

let io: Server | null = null;
let emitter: Emitter | null = null;

export function initSocket(server: HttpServer): Server {
  io = new Server(server, {
    cors: {
      origin: env.CLIENT_URL,
      methods: ["GET", "POST"],
    },
  });

  const pubClient = getRedisClient();
  const subClient = pubClient.duplicate();

  io.adapter(createAdapter(pubClient, subClient));

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("join-assignment", (assignmentId: string) => {
      if (!isValidAssignmentId(assignmentId)) {
        return;
      }

      socket.join(getAssignmentRoom(assignmentId));
    });

    socket.on("leave-assignment", (assignmentId: string) => {
      if (!isValidAssignmentId(assignmentId)) {
        return;
      }

      socket.leave(getAssignmentRoom(assignmentId));
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
}

function isValidAssignmentId(assignmentId: string) {
  return ASSIGNMENT_ID_PATTERN.test(assignmentId);
}

export function getAssignmentRoom(assignmentId: string) {
  return `assignment:${assignmentId}`;
}

function getEmitter(): Emitter {
  if (!emitter) {
    emitter = new Emitter(getRedisClient());
  }

  return emitter;
}

function emitToAssignmentRoom(
  event: AssignmentSocketEvent,
  assignmentId: string,
  payload: AssignmentProcessingPayload | AssignmentCompletedPayload | AssignmentFailedPayload,
) {
  getEmitter()
    .to(getAssignmentRoom(assignmentId))
    .emit(event, payload as unknown as Record<string, unknown>);
}

export function emitAssignmentProcessing(
  payload: AssignmentProcessingPayload,
) {
  emitToAssignmentRoom(
    ASSIGNMENT_SOCKET_EVENTS.PROCESSING,
    payload.assignmentId,
    payload,
  );
}

export function emitAssignmentCompleted(payload: AssignmentCompletedPayload) {
  emitToAssignmentRoom(
    ASSIGNMENT_SOCKET_EVENTS.COMPLETED,
    payload.assignmentId,
    payload,
  );
}

export function emitAssignmentFailed(payload: AssignmentFailedPayload) {
  emitToAssignmentRoom(
    ASSIGNMENT_SOCKET_EVENTS.FAILED,
    payload.assignmentId,
    payload,
  );
}
