import {Link, useParams} from "react-router";
import {useAppSelector} from "../../../../app/store/hooks/storeHookes";
import Button from "../../../../shared/ui/components/Button";
import CircleLoading from "../../../../shared/ui/components/Loaders";
import {formatDuration} from "../../../../shared/utils/formatDuration";
import {useVideoAction} from "../../../watch-together";
import {useVideo} from "../../hooks/videoHook";
import {VideoDescription} from "../components/video/VideoDescription";
import {VideoInfo} from "../components/video/VideoInfo";
import VideoPlayer from "../components/video/VideoPlayer";

const WatchPage = () => {
  const {id: videoId} = useParams<string>();
  const {video, isLoading, isError} = useVideo(videoId);
  const {roomId, host} = useAppSelector((s) => s.room);
  const {user} = useAppSelector((s) => s.auth);
  const {videoSet} = useVideoAction();
  const isHost = user?.id === host?.id;

  if (isLoading) {
    return <CircleLoading />;
  }

  if (isError || !video) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">Video not found</h1>
        <p className="text-sm text-(--muted)">
          It may have been removed, or the link is wrong.
        </p>
        <Link
          to="/home"
          className="text-sm font-medium text-(--primary) underline"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 p-4">
      <VideoPlayer
        src={video.videoUrl}
        poster={video.thumbnailUrl}
        title={video.title}
        className="border border-(--border)"
        isHost={isHost}
       />

       <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <VideoInfo
          title={video.title}
          duration={formatDuration(video.duration)}
          createdAt={video.createdAt}
          genres={video.genre}
        />
        {roomId && videoId && (
          <Button
            variant="secondary"
            onClick={() => videoSet(videoId)}
            className="shrink-0"
          >
            Watch with room
          </Button>
        )}
      </div>

      <VideoDescription key={videoId} text={video.description} />
    </div>
  );
};

export default WatchPage;
