import {
  Container,
  Controls,
  FullscreenButton,
  MuteButton,
  PlayButton,
  Time,
  TimeSlider,
  VolumeSlider
} from "@videojs/react";
import { Video } from "@videojs/react/video";
import { memo, type ReactNode } from "react";
import {
  LuMaximize,
  LuMinimize,
  LuPause,
  LuPlay,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";
import {Player} from '../../../player'
 
type PropType = {
  src: string;
  poster?: string;
  title?: string;
  autoPlay?: boolean;
  children?: ReactNode;
  className?: string;
};

const btn = "rounded-md px-3 py-1 text-sm hover:bg-white/20 cursor-pointer";
const fade = "transition-opacity opacity-0 data-[visible]:opacity-100";

const VideoPlayer = ({
  src,
  poster,
  title,
  autoPlay = false,
  children,
  className,
}: PropType) => (
  <Player>
    <Container
      className={`border   relative aspect-video w-full overflow-hidden rounded-lg bg-black text-white ${className ?? ""}`}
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
          <TimeSlider.Root className="relative flex h-5 cursor-pointer items-center">
            <TimeSlider.Track className="relative h-1 w-full rounded-full bg-white/30">
              <TimeSlider.Buffer className="absolute inset-y-0 left-0 w-(--media-slider-buffer) rounded-full bg-white/40" />
              <TimeSlider.Fill className="absolute inset-y-0 left-0 w-(--media-slider-fill) rounded-full bg-[#e50914]" />
            </TimeSlider.Track>
            <TimeSlider.Thumb className="absolute left-(--media-slider-fill) h-3 w-3 -translate-x-1/2 rounded-full bg-(--primary)" />
          </TimeSlider.Root>

          <Controls.Group className="flex items-center justify-between pr-4 gap-2 ">
            <span className="flex items-center ">
              <PlayButton
                className={btn}
                render={(props, state) => (
                  <button {...props}>
                    {state.paused ? <LuPlay /> : <LuPause />}
                  </button>
                )}
              />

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
  </Player>
);
 
export default memo(VideoPlayer);
