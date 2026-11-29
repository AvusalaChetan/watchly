import type {Socket} from "socket.io";
import requestModel from "../../models/request.model.js";
import {ERROR, ROOM_JOIN_ACCEPTED} from "../event.js";
import {playbackStates} from "../state/playbackStates.js";
import {room} from "../state/rooms.js";
import type {PlaybackState} from "../types/state.types.js";

export async function reConnectHandler(socket: Socket) {
  const user = socket.data.user;
  socket.join("user:" + user._id.toString());
  const roomId = socket.handshake.auth.roomId;

  try {
    if (roomId && !socket.recovered) {
      const r = room.get(roomId);
      if (r) {
        const userId = user._id.toString();
        const isHost = r.hostId === userId;
        const accepted = isHost
          ? true
          : await requestModel.exists({
              roomId,
              user: user._id,
              status: "accepted",
            });

        if (accepted) {
          socket.join(roomId);
          socket.data.roomId = roomId;

          const pbState: PlaybackState | undefined = playbackStates.get(roomId);
          socket.to(roomId).emit(ROOM_JOIN_ACCEPTED, {
            message: `${socket.data.user.username} rejoined`,
          });

          if (pbState) {
            socket.emit(ROOM_JOIN_ACCEPTED, {
              message: "Playback state",
              pbState,
            });
          }
        }
      }
    }
  } catch (error) {
    socket.emit(ERROR, {message: "something went worng "});
  }
}
