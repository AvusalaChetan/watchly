type PropType = {
  roomId: string;
  handleCopy: () => void;
  copied: boolean;
};

const RoomCodeBar = ({roomId, handleCopy, copied}: PropType) => {
  return (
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
  );
};

export default RoomCodeBar;
