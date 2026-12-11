import type {Server, Socket} from "socket.io";
import {ERROR, MESSAGE} from "../event.js";
import {room} from "../state/rooms.js";

type messageType = {
  roomId: string;
  message: string;
};

export function handleChatMessage(io: Server, socket: Socket) {
  const {user} = socket.data;

  socket.on(MESSAGE, ({roomId, message}: messageType) => {
    if (!roomId || typeof message !== "string" || !message.trim()) {
      socket.emit(ERROR, {message: "roomId and message is required"});
      return;
    }
    const r = room.get(roomId);
    console.log(roomId, "message ==> ", message);
    console.log()
    if (
      !socket.rooms.has(roomId) ||
      !r?.members.includes(user._id.toString())
    ) {
      socket.emit(ERROR, {message: "you are not a member of this room"});
      return;
    }

    if (message.length > 500) {
      socket.emit(ERROR, {
        message: "message length should be less than 500 characters",
      });
      return;
    }

    console.log("mgs woring");
    io.to(roomId).emit(MESSAGE, {
      user: {username: user.username, id: user._id.toString()},
      hostId:r.hostId,
      message: message.trim(),
      createdAt: Date.now(),
      roomId,
    });
  });
}
