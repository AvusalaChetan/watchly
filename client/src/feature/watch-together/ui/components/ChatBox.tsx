import {useEffect, useState, type JSX} from "react";
import Button from "../../../../shared/ui/components/Button";
import {useSocket} from "../../hooks/useSocket";

type Prop={
  onClose:()=>void
  className:string
}

const ChatBox = ({onClose, className}:Prop): JSX.Element => {
  const {socket, roomId, setRoomId} = useSocket();
  const [copied, setCopied] = useState(false);
  const [join, setJoin] = useState(false);
  const handleCreateRoom = () => {
    socket?.emit("room:create");
  };

  useEffect(() => {
    socket?.on("room:created", ({roomId}) => {
      setRoomId(roomId);
      console.log(roomId);
    });
  }, [socket, setRoomId]);

  const handleCopy = async () => {
    if (!roomId) return;
    await navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <aside
      aria-label="Chat"
      className={`flex h-96 min-h-80 flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-lg shadow-black/10 lg:h-full ${className}`}
    >
      <button onClick={onClose}>close</button>
      <div className="flex items-center justify-between border-b border-(--border) px-4 py-3">
        <div>
          <h2 className="font-semibold text-(--foreground)">
            {roomId ? "Live chat" : "Watch together"}
          </h2>
          <p className="mt-0.5 text-xs text-(--muted)">
            {roomId ? "Connected room" : "Create or join a room"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            className="rounded-lg px-3 py-2"
            onClick={handleCreateRoom}
          >
            Create
          </Button>
          {!roomId && (
            <Button
              className="rounded-lg bg-green-500 px-3 py-2 hover:bg-green-600"
              onClick={() => setJoin((value) => !value)}
            >
              Join
            </Button>
          )}
        </div>
      </div>

      {roomId && (
        <div className="mx-4 mt-3 flex items-center justify-between rounded-xl border border-(--border) bg-(--bg) px-3 py-2">
          <div className="min-w-0">
            <p className="text-xs text-(--muted)">Room code</p>
            <p className="truncate text-sm font-medium text-(--foreground)">
              {roomId}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="ml-3 shrink-0 rounded-lg border border-(--border) px-3 py-1.5 text-xs font-medium text-(--foreground) transition hover:border-(--primary) hover:text-(--primary)"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}

      {join && (
        <div className="mx-4 mt-3 flex gap-2 rounded-xl border border-(--border) bg-(--bg) p-2">
          <input
            type="text"
            className="min-w-0 flex-1 rounded-lg bg-transparent px-3 text-sm text-(--foreground) outline-none placeholder:text-(--muted)"
            placeholder="Enter room code"
          />
          <Button className="shrink-0 rounded-lg px-3 py-2">
            Join room
          </Button>
        </div>
      )}

      <div className="flex flex-1 items-center justify-center p-6 text-center">
        <p className="max-w-52 text-sm leading-6 text-(--muted)">
          Start a room or join friends to begin watching together.
        </p>
      </div>
    </aside>
  );
};

export default ChatBox;
