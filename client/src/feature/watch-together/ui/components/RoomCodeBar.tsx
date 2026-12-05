import { LuCheck, LuCopy } from "react-icons/lu";
import Button from "../../../../shared/ui/components/Button";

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
      <Button
        variant="icon"
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Room code copied" : "Copy room code"}
        title={copied ? "Copied!" : "Copy room code"}
        className={`ml-3 shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) active:scale-95 ${
          copied
            ? "border-green-500/50 bg-green-500/10 text-green-400"
            : "border-(--border) text-(--foreground) hover:border-(--primary) hover:bg-(--primary)/10 hover:text-(--primary)"
        }`}
      >
        {copied ? <LuCheck className="size-4" /> : <LuCopy className="size-4" />}
      </Button>
    </div>
  );
};

export default RoomCodeBar;
