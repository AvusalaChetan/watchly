import type { Genre } from "../../../types/video.types";

type Props = {
  title: string;
  duration: string;
  createdAt: string;
  genres?: Genre[];
};

export const VideoInfo = ({ title, duration, createdAt, genres = [] }: Props) => (
  <div className="space-y-2">
    <h1 className="text-xl font-semibold capitalize md:text-2xl">{title}</h1>
    <div className="flex flex-wrap items-center gap-2 text-sm text-(--muted)">
      <span>{duration}</span>
      <span aria-hidden>•</span>
      <span>
        {new Date(createdAt).toLocaleDateString(undefined, {
          year: "numeric", month: "short", day: "numeric",
        })}
      </span>
      {genres.map((g) => (
        <span key={g} className="rounded-full border border-(--border) bg-(--surface) px-3 py-0.5 text-xs capitalize">
          {g}
        </span>
      ))}
    </div>
  </div>
);