import {useEffect, useState} from "react";
import {useAppSelector} from "../../../app/store/hooks/storeHookes";
import {showAppError, toastInfo} from "../../../shared/utils/helpers/toast";
import {usePlayer} from "../../videos/player";
import {
  ERROR,
  VIDEO_CHANGED,
  VIDEO_PAUSE,
  VIDEO_PLAY,
  VIDEO_SEEK,
  VIDEO_SET,
} from "../events";
import type {PbState} from "../types/room.types";
import {useSocket} from "./useSocket";

type VideoChangedPayload = {
  playbackStates: PbState | null;
};

export const useVideoAction = () => {
  const {socket, roomId, host} = useSocket();
  const [playbackStates, setPlaybackStates] = useState<PbState | null>(null);
  const {user} = useAppSelector((s) => s.auth);
  const isHost = user?.id === host?.id;
  
  // state is  playerState
  const player = usePlayer((state) => ({
    currentTime: state.currentTime,
    paused: state.paused,
    duration: state.duration,
    play: state.play,
    pause: state.pause,
    seek: state.seek,
  }));

  useEffect(() => {
    if (roomId) {
      setPlaybackStates(JSON.parse(localStorage.getItem(roomId) ?? "null"));
    }
  }, [roomId]);

  useEffect(() => {
    if (!player || !socket) return;

    const videoChage = (data: VideoChangedPayload) => {
      const state = data?.playbackStates;
      if (!state?.videoId) return;
      setPlaybackStates(state);
    };

    const syncPlayback = async (data: PbState) => {
      if (!roomId) return;

      try {
        await player.seek(data.time);

        if (data.isPlaying) {
          await player.play();
        } else {
          player.pause();
        }

        setPlaybackStates(data);
        localStorage.setItem(roomId, JSON.stringify(data));
      } catch (error) {
        console.error("Failed to sync playback", error);
        socket?.on(ERROR, (err) => showAppError(err.message));
      }
    };

    const videoSeek = async () => {
      if (!roomId) return;
      socket?.on(VIDEO_SEEK, (data: PbState) => {
        setPlaybackStates(data);
        localStorage.setItem(roomId, JSON.stringify(data));
      });
    };

    if (!roomId) return;
    localStorage.setItem(roomId, JSON.stringify(playbackStates));

    socket?.on(VIDEO_CHANGED, videoChage);
    socket?.on(VIDEO_PLAY, syncPlayback);
    socket?.on(VIDEO_PAUSE, syncPlayback);
    socket?.on(VIDEO_SEEK, videoSeek);

    return () => {
      socket?.off(VIDEO_CHANGED, videoChage);
      socket?.off(VIDEO_PLAY, syncPlayback);
      socket?.off(VIDEO_PAUSE, syncPlayback);
      socket?.off(VIDEO_SEEK, videoSeek);
    };
  }, [socket, playbackStates, roomId, player]);

  const videoSet = (videoId: string) => {
    if (!roomId || !videoId) return;
    socket?.emit(VIDEO_SET, {roomId, videoId});
    toastInfo("video is set by host");
  };

  const onPlay = () => {
    if (!roomId) return;

    if (isHost) {
      void player.play();
    } else {
      toastInfo("Only the host can control playback");
      return;
    }

    if (!Number.isFinite(player.currentTime)) return;

    socket?.emit(VIDEO_PLAY, {roomId, time: player.currentTime});
  };

  const onPause = () => {
    if (!roomId && !isHost) {
      toastInfo("Only the host can control playback");
      return;
    }
    if (!Number.isFinite(player.currentTime)) return;
    socket?.emit(VIDEO_PAUSE, {roomId, time: player.currentTime});
    player.pause();
  };

  const videoSeek = (time: number) => {
    if (!roomId) return;
    socket?.emit(VIDEO_SEEK, {roomId, time});
    onPause();
  };

  return {playbackStates, player, videoSet, onPlay, onPause, videoSeek};
};
