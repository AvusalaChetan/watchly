import {useCallback, useEffect, useRef} from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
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
import {setPlaybackState} from "../state/socketSlice";
import type {PbState} from "../types/room.types";
import {useSocket} from "./useSocket";

type VideoChangedPayload = {
  playbackStates: PbState | null;
};

export const useVideoAction = () => {
  const {socket, roomId, host} = useSocket();
  const dispatch = useAppDispatch();
  const playbackStates = useAppSelector((s) => s.room.playbackStates);
  const {user} = useAppSelector((s) => s.auth);
  const isHost = user?.id === host?.id;
  const lastSyncedKeyRef = useRef<string | null>(null);

  // usePlayer return player state 
  const player = usePlayer((state) => ({
    currentTime: state.currentTime,
    paused: state.paused,
    duration: state.duration,
    play: state.play,
    pause: state.pause,
    seek: state.seek,
  }));

  const applyPlayerState = useCallback(
    async (state: PbState) => {
      if (!player || !Number.isFinite(player.duration) || player.duration <= 0) {
        return;
      }

      try {
        await player.seek(state.time);
        if (state.isPlaying) {
          await player.play();
        } else {
          player.pause();
        }
      } catch (error) {
        console.error("Failed to sync playback", error);
      }
    },
    [player],
  );

  useEffect(() => {
    if (!roomId || playbackStates) return;
    const raw = localStorage.getItem(roomId);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw) as PbState | null;
      if (saved) dispatch(setPlaybackState(saved));
    } catch {
      // ignore invalid stored playback state
    }
  }, [roomId, playbackStates, dispatch]);

  useEffect(() => {
    if (!roomId || isHost || !playbackStates?.videoId) return;
    if (!Number.isFinite(player.duration) || player.duration <= 0) return;

    const syncKey = `${roomId}:${playbackStates.videoId}:${playbackStates.updatedAt}`;
    if (lastSyncedKeyRef.current === syncKey) return;
    lastSyncedKeyRef.current = syncKey;

    void applyPlayerState(playbackStates);
  }, [roomId, isHost, playbackStates, player.duration, applyPlayerState]);

  useEffect(() => {
    if (!player || !socket || !roomId) return;

    const videoChage = (data: VideoChangedPayload) => {
      const state = data?.playbackStates;
      if (!state?.videoId) return;
      dispatch(setPlaybackState(state));
    };

    const syncPlayback = async (data: PbState) => {
      dispatch(setPlaybackState(data));
      lastSyncedKeyRef.current = `${roomId}:${data.videoId}:${data.updatedAt}`;
      await applyPlayerState(data);
    };

    const handleVideoSeek = async (data: PbState) => {
      dispatch(setPlaybackState(data));
      lastSyncedKeyRef.current = `${roomId}:${data.videoId}:${data.updatedAt}`;
      await applyPlayerState(data);
    };

    const handleError = (err: {message?: string}) => {
      if (err?.message) showAppError(err.message);
    };

    socket.on(VIDEO_CHANGED, videoChage);
    socket.on(VIDEO_PLAY, syncPlayback);
    socket.on(VIDEO_PAUSE, syncPlayback);
    socket.on(VIDEO_SEEK, handleVideoSeek);
    socket.on(ERROR, handleError);

    return () => {
      socket.off(VIDEO_CHANGED, videoChage);
      socket.off(VIDEO_PLAY, syncPlayback);
      socket.off(VIDEO_PAUSE, syncPlayback);
      socket.off(VIDEO_SEEK, handleVideoSeek);
      socket.off(ERROR, handleError);
    };
  }, [socket, roomId, player, dispatch, applyPlayerState]);

  const videoSet = (videoId: string) => {
    if (!roomId || !videoId) return;
    socket?.emit(VIDEO_SET, {roomId, videoId});
    if (!isHost) {
      toastInfo("video is set by host");
    }
  };

  const onPlay = () => {
    if (!roomId) return;

    if (!isHost) {
      toastInfo("Only the host can control playback");
      return;
    }

    void player.play();
    toastInfo("video is played by host");

    if (!Number.isFinite(player.currentTime)) return;
    socket?.emit(VIDEO_PLAY, {roomId, time: player.currentTime});
  };

  const onPause = () => {
    if (!roomId) return;

    if (!isHost) {
      toastInfo("Only the host can control playback");
      return;
    }

    player.pause();
    toastInfo("video is paused by host");
    if (!Number.isFinite(player.currentTime)) return;
    socket?.emit(VIDEO_PAUSE, {roomId, time: player.currentTime});
  };

  const videoSeek = (time: number) => {
    if (!roomId) return;
    socket?.emit(VIDEO_SEEK, {roomId, time});
    onPause();
  };

  return {
    playbackStates,
    player,
    roomId,
    isHost,
    videoSet,
    onPlay,
    onPause,
    videoSeek,
  };
};
