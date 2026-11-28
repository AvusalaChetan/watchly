import type {Server, Socket} from "socket.io";
import {ERROR, VIDEO_PAUSE, VIDEO_PLAY, VIDEO_SEEK} from "../event.js";
import {playbackStates} from "../state/playbackStates.js";
import {room} from "../state/rooms.js";

export function registerVideoHandlers(io: Server, socket: Socket) {
  const {user} = socket.data;
  socket.on(
    VIDEO_PLAY,
    async ({roomId, time}: {roomId: string; time: number}) => {
      const r = room.get(roomId);
      if (!r) {
        console.log("room not found", roomId);
        socket.emit("error", {message: "room not found with provide roomId"});
        return;
      }
      try {
        if (user._id.toString() !== r.hostId) {
          socket.emit("error", {
            message: "only host can play video and pause video",
          });
          return;
        }

        playbackStates.set(roomId, {
          time,
          isPlaying: true,
          updatedAt: Date.now(),
        });

        socket.to(roomId).emit(VIDEO_PLAY, playbackStates.get(roomId));
      } catch (error) {
        console.log("error from vidoe_play", error);
        socket.emit(ERROR, {message: "failed to play video"});
      }
    },
  );

  socket.on(
    VIDEO_PAUSE,
    async ({roomId, time}: {roomId: string; time: number}) => {
      const r = room.get(roomId);
      if (!r) {
        console.log("room not found", roomId);
        socket.emit("error", {message: "room not found with provide roomId"});
        return;
      }
      try {
        if (user._id.toString() !== r.hostId) {
          socket.emit("error", {
            message: "only host can play video and pause video",
          });
          return;
        }

        playbackStates.set(roomId, {
          time,
          isPlaying: false,
          updatedAt: Date.now(),
        });

        socket.to(roomId).emit(VIDEO_PAUSE, playbackStates.get(roomId));
      } catch (error) {
        console.log("error from vidoe_pause", error);
        socket.emit(ERROR, {message: "failed to pause video"});
      }
    },
  );

  socket.on(
    VIDEO_SEEK,
    async ({roomId, time}: {roomId: string; time: number}) => {
      try {
        const r = room.get(roomId);
        if (!r) {
          console.log("room not found", roomId);
          socket.emit("error", {message: "room not found with provide roomId"});
          return;
        }
        if (user._id.toString() !== r.hostId) {
          socket.emit("error", {
            message: "Only the room host can seek the video.",
          });

          return;
        }
        const prev = playbackStates.get(roomId);
        playbackStates.set(roomId, {
          time,
          isPlaying: prev?.isPlaying ?? false,
          updatedAt: Date.now(),
        });
        socket.to(roomId).emit(VIDEO_SEEK, playbackStates);
      } catch (error) {
        console.log("error from vidoe_play", error);
        socket.emit(ERROR, {message: "failed to pause video"});
      }
    },
  );
}
