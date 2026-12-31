import {type Server as HttpServer} from "node:http";
import {Server} from "socket.io";
import {socketAuthenticated} from "../middleware/socket.middelware.js";
import {handleChatMessage} from "./handlers/chat.handler.js";
import {reConnectHandler} from "./handlers/rejoin.handler.js";
import {
  cancelPendingDisconnect,
  registerRoomHandlers,
  scheduleDisconnectCleanup,
} from "./handlers/room.handler.js";
import {videoHandlers} from "./handlers/video.handler.js";
import type {
  ClientToServerEvents,
  InterServerEvents,
  ServerToClientEvents,
} from "./types/socket.types.js";

export default function socketServer(httpServer: HttpServer) {
  const io = new Server<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents
  >(httpServer, {
    cors: {
      origin: "*",
      credentials: true,
    },
    connectionStateRecovery: {
      maxDisconnectionDuration: 4 * 60 * 1000,
    },
  });

  io.use(socketAuthenticated);

  io.on("connection", async (socket) => {
    const userId = socket.data.user?._id?.toString();
    if (userId) {
      cancelPendingDisconnect(userId);
    }

    socket.on("disconnect", () => {
      console.log(`User Disconnected : ${socket.id}`);
      void scheduleDisconnectCleanup(io, socket);
    });

    await reConnectHandler(socket);
    registerRoomHandlers(io, socket);
    videoHandlers(io, socket);
    handleChatMessage(io, socket);
  });

  return io;
}
