import {
  Container,
  Controls,
  FullscreenButton,
  MuteButton,
  PlayButton,
  Time,
  TimeSlider,
  VolumeSlider,
} from "@videojs/react";

import {Video} from "@videojs/react/video";
import {type ReactNode} from "react";
import {
  LuMaximize,
  LuMinimize,
  LuPause,
  LuPlay,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";
import {useVideoAction} from "../../../../watch-together";
import { DragWatcher } from "./DrageWatcher";

type PropType = {
  src: string;
  poster?: string;
  title?: string;
  autoPlay?: boolean;
  children?: ReactNode;
  className?: string;
  isHost?: boolean;
};

const btn =
  "inline-flex size-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary)";

const fade =
  "opacity-0 transition-opacity duration-300 group-hover/player:opacity-100 group-focus-within/player:opacity-100 data-[visible]:opacity-100";

const VideoPlayer = ({
  src,
  poster,
  title,
  autoPlay = false,
  children,
  className,
  isHost
}: PropType) => {
  
  const {
    onPause,
    onPlay,
    player,
    videoSeek,
    roomId,
    isHost: isRoomHost,
  } = useVideoAction();
  
  const isMember = Boolean(roomId && !(isHost ?? isRoomHost));
  return (
    <div>
      <Container
        className={`group/player relative aspect-video w-full overflow-hidden rounded-2xl bg-black text-white shadow-2xl ring-1 ring-white/10 ${className ?? ""}`}
      >
        <Video
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          playsInline
          className="block h-full w-full"
        />

        <Controls.Root>
          <Controls.Content
            className={`absolute inset-x-0 top-0 flex items-center justify-between bg-linear-to-b from-black/70 to-transparent p-3 ${fade}`}
          >
            <span className="truncate font-medium">{title}</span>
            <FullscreenButton
              className={btn}
              render={(props, state) => (
                <button {...props}>
                  {state.fullscreen ? <LuMinimize /> : <LuMaximize />}
                </button>
              )}
            />
          </Controls.Content>

          <Controls.Content
            className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-3 ${fade}`}
          >
            <TimeSlider.Root
              className="relative flex h-6 cursor-pointer items-center"
              render={(props, state) => (
                <div {...props}>
                  <TimeSlider.Track className="relative h-1 w-full rounded-full bg-white/25">
                    <TimeSlider.Buffer className="absolute inset-y-0 left-0 w-(--media-slider-buffer) rounded-full bg-white/40" />
                    <TimeSlider.Fill className="absolute inset-y-0 left-0 w-(--media-slider-fill) rounded-full bg-(--primary)" />
                  </TimeSlider.Track>
                  <DragWatcher
                    dragging={state.dragging}
                    value={state.value}
                    onEnd={videoSeek}
                  />
                </div>
              )}
            />

            <Controls.Group className="flex items-center justify-between gap-3">
              <span className="flex items-center ">
                {isMember ? (
                  <button
                    type="button"
                    className={btn}
                    aria-label={player.paused ? "Play" : "Pause"}
                    onClick={player.paused ? onPlay : onPause}
                  >
                    {player.paused ? <LuPlay /> : <LuPause />}
                  </button>
                ) : (
                  <PlayButton
                    className={btn}
                    onClick={player.paused ? onPlay : onPause}
                    render={(props, state) => (
                      <button {...props}>
                        {state.paused ? <LuPlay /> : <LuPause />}
                      </button>
                    )}
                  />
                )}

                <MuteButton
                  className={btn}
                  render={(props, state) => (
                    <button {...props}>
                      {state.muted ? <LuVolumeX /> : <LuVolume2 />}
                    </button>
                  )}
                />
                <span>
                  <VolumeSlider.Root className="relative flex h-5 w-20 cursor-pointer items-center">
                    <VolumeSlider.Track className="relative h-1 w-full rounded-full bg-white/30">
                      <VolumeSlider.Fill className="absolute inset-y-0 left-0 w-(--media-slider-fill) rounded-full bg-white" />
                    </VolumeSlider.Track>
                    <VolumeSlider.Thumb className="absolute left-(--media-slider-fill) h-3 w-3 -translate-x-1/2 rounded-full bg-white" />
                  </VolumeSlider.Root>
                </span>
              </span>

              <span className="text-sm tabular-nums">
                <Time.Value type="current" /> / <Time.Value type="duration" />
              </span>
            </Controls.Group>
          </Controls.Content>
        </Controls.Root>

        {children}
      </Container>
    </div>
  );
};

export default VideoPlayer;
