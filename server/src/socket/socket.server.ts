import { type Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { socketAuthenticated } from "../middleware/socket.middelware.js";
import { reConnectHandler } from "./handlers/rejoin.handler.js";
import { registerRoomHandlers } from "./handlers/room.handler.js";
import { registerVideoHandlers } from "./handlers/video.handler.js";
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
    await reConnectHandler(socket);
    registerRoomHandlers(io, socket);
    registerVideoHandlers(io, socket);

    socket.on("disconnect", () => {
      console.log(`User Disconnected : ${socket.id}`);
    });
  });

  return io;
}
