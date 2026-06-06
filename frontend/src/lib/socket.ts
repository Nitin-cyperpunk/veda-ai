import { io, type Socket } from "socket.io-client";

import { ASSIGNMENT_SOCKET_EVENTS } from "@/types/socket";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:3001";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ["websocket"],
    });
  }

  return socket;
}

export function connectSocket(): Socket {
  const client = getSocket();

  if (!client.connected) {
    client.connect();
  }

  return client;
}

export function disconnectSocket(): void {
  socket?.disconnect();
  socket = null;
}

export function joinAssignmentRoom(assignmentId: string) {
  getSocket().emit("join-assignment", assignmentId);
}

export function leaveAssignmentRoom(assignmentId: string) {
  getSocket().emit("leave-assignment", assignmentId);
}

export { ASSIGNMENT_SOCKET_EVENTS };
