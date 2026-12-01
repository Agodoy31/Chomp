import http from 'http';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import { sessionMiddleware } from '../sessions/session';
import type { SocketHandlerRegistrar } from './socket.interfaces';
import { getConversationRoom, getUserRoom } from './rooms';

export { getConversationRoom, getUserRoom };

let io: Server | null = null;

export const getIO = (): Server | null => io;

export const closeSocketServer = async (): Promise<void> => {
  if (io) {
    const activeServer = io;
    io = null;
    await activeServer.close();
  }
};

export const evictUserFromRoom = (userId: string, room: string): void => {
  if (!io) {
    return;
  }
  io.in(getUserRoom(userId)).socketsLeave(room);
};

export const evictRoom = (room: string): void => {
  if (!io) {
    return;
  }
  io.in(room).socketsLeave(room);
};

export const initSocketServer = (
  httpServer: http.Server,
  clientUrl: string,
  registrars: SocketHandlerRegistrar[] = []
): Server => {
  if (io) {
    return io;
  }

  const server = new Server(httpServer, {
    cors: {
      origin: clientUrl,
      credentials: true,
      methods: ['GET', 'POST'],
    },
  });

  server.engine.use(sessionMiddleware);

  server.use((socket, next) => {
    const userId = socket.request.session?.userId;
    const sessionId = socket.request.sessionID;
    if (!userId || !mongoose.isObjectIdOrHexString(userId) || !sessionId) {
      return next(new Error('ERR_AUTHENTICATION_REQUIRED'));
    }
    socket.data.userId = userId;
    socket.data.sessionId = sessionId;
    next();
  });

  server.on('connection', (socket) => {
    const userRoom = getUserRoom(socket.data.userId);
    void socket.join(userRoom);
    for (const registrar of registrars) {
      registrar(socket);
    }
  });

  io = server;
  return io;
};

export const disconnectSessionSockets = async (
  userId: string,
  sessionId: string
): Promise<void> => {
  if (!io || !userId || !sessionId) {
    return;
  }
  const sockets = await io.in(getUserRoom(userId)).fetchSockets();
  for (const socket of sockets) {
    if (socket.data.sessionId === sessionId) {
      socket.disconnect(true);
    }
  }
};
