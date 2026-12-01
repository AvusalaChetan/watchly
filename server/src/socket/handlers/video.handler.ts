import type {Server, Socket} from "socket.io";
import {
  ERROR,
  VIDEO_CHANGED,
  VIDEO_PAUSE,
  VIDEO_PLAY,
  VIDEO_SEEK,
  VIDEO_SET,
} from "../event.js";
import {playbackStates} from "../state/playbackStates.js";
import {room} from "../state/rooms.js";

type PlaybackUpdate = {roomId: string; time: number};
type VideoSelection = {roomId: string; videoId: string};

function isPlaybackUpdate(data: unknown): data is PlaybackUpdate {
  if (typeof data !== "object" || data === null) return false;

  const {roomId, time} = data as {roomId?: unknown; time?: unknown};
  return (
    typeof roomId === "string" &&
    roomId.length > 0 &&
    typeof time === "number" &&
    Number.isFinite(time) &&
    time >= 0
  );
}

function isVideoSelection(data: unknown): data is VideoSelection {
  if (typeof data !== "object" || data === null) return false;

  const {roomId, videoId} = data as {
    roomId?: unknown;
    videoId?: unknown;
  };
  return (
    typeof roomId === "string" &&
    roomId.length > 0 &&
    typeof videoId === "string" &&
    videoId.length > 0
  );
}

export function videoHandlers(io: Server, socket: Socket) {
  const {user} = socket.data;

  socket.on(VIDEO_SET, (data: unknown) => {
    if (!isVideoSelection(data)) {
      socket.emit(ERROR, {message: "roomId and videoId are required"});
      return;
    }
    const {roomId, videoId} = data;

    const pbState = playbackStates.get(roomId);
    const r = room.get(roomId);
    if (!pbState) {
      socket.emit(ERROR, {message: "Playback state not found for this room"});
      return;
    }
    if (!r) {
      socket.emit(ERROR, {message: "Room not found"});
      return;
    }

    if (r.hostId.toString() !== user._id.toString()) {
      socket.emit(ERROR, {message: "Only the host can set the video"});
      return;
    }

    pbState.videoId = videoId.toString();
    pbState.updatedAt = Date.now();
    playbackStates.set(roomId, pbState);

    io.to(roomId).emit(VIDEO_CHANGED, {videoId});
  });

  socket.on(
    VIDEO_PLAY,
    async (data: unknown) => {
      if (!isPlaybackUpdate(data)) {
        socket.emit(ERROR, {message: "roomId and a valid time are required"});
        return;
      }
      const {roomId, time} = data;

      const r = room.get(roomId);
      if (!r) {
        console.log("room not found", roomId);
        socket.emit(ERROR, {message: "room not found with provide roomId"});
        return;
      }
      try {
        if (user._id.toString() !== r.hostId) {
          socket.emit(ERROR, {
            message: "only host can play video and pause video",
          });
          return;
        }

        const prev = playbackStates.get(roomId);
        playbackStates.set(roomId, {
          time,
          isPlaying: true,
          videoId: prev?.videoId ?? null,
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
    async (data: unknown) => {
      if (!isPlaybackUpdate(data)) {
        socket.emit(ERROR, {message: "roomId and a valid time are required"});
        return;
      }
      const {roomId, time} = data;

      const r = room.get(roomId);
      if (!r) {
        console.log("room not found", roomId);
        socket.emit(ERROR, {message: "room not found with provide roomId"});
        return;
      }
      try {
        if (user._id.toString() !== r.hostId) {
          socket.emit(ERROR, {
            message: "only host can play video and pause video",
          });
          return;
        }

        const prev = playbackStates.get(roomId);
        playbackStates.set(roomId, {
          time,
          isPlaying: false,
          videoId: prev?.videoId ?? null,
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
    async (data: unknown) => {
      if (!isPlaybackUpdate(data)) {
        socket.emit(ERROR, {message: "roomId and a valid time are required"});
        return;
      }
      const {roomId, time} = data;

      try {
        const r = room.get(roomId);
        if (!r) {
          console.log("room not found", roomId);
          socket.emit(ERROR, {message: "room not found with provide roomId"});
          return;
        }
        if (user._id.toString() !== r.hostId) {
          socket.emit(ERROR, {
            message: "Only the room host can seek the video.",
          });

          return;
        }
        const prev = playbackStates.get(roomId);
        playbackStates.set(roomId, {
          time,
          isPlaying: prev?.isPlaying ?? false,
          videoId: prev?.videoId ?? null,
          updatedAt: Date.now(),
        });
        socket.to(roomId).emit(VIDEO_SEEK, playbackStates.get(roomId));
      } catch (error) {
        console.log("error from vidoe_play", error);
        socket.emit(ERROR, {message: "failed to pause video"});
      }
    },
  );
}
