import {useEffect, useState} from "react";
import {VIDEO_CHANGED, VIDEO_SET} from "../events";
import type {PbState} from "../types/room.types";
import {useSocket} from "./useSocket";

type VideoChangedPayload = {
  playbackStates: PbState | null;
};

export const useVideoAction = () => {
  const {socket, roomId} = useSocket();
  const [playbackStates, setPlaybackStates] = useState<PbState | null>(null);

  useEffect(() => {
    if (roomId) {
      try {
        setPlaybackStates(JSON.parse(localStorage.getItem(roomId) ?? "null"));
      } catch {
        setPlaybackStates(null);
      }
    }
  }, [roomId]);

  useEffect(() => {
    const videoChage = (data: VideoChangedPayload) => {
      const state = data?.playbackStates;

      if (!state?.videoId) return;
      setPlaybackStates(state);
    };
    if (!roomId) return;
    localStorage.setItem(roomId, JSON.stringify(playbackStates));

    console.log(playbackStates);

    socket?.on(VIDEO_CHANGED, videoChage);

    return () => {
      socket?.off(VIDEO_CHANGED, videoChage);
    };
  }, [socket, playbackStates, roomId]);

  const videoSet = (videoId: string) => {
    if (!roomId || !videoId) return;
    socket?.emit(VIDEO_SET, {roomId, videoId});
  };

  return {playbackStates, videoSet};
};
