type MessageProps = {
  name: string;
  message: string;
  createdAt?: string | number | Date | null;
  isHost?: boolean;
  isOwn?: boolean;
};

const COLORS = [
  "text-red-400",
  "text-orange-400",
  "text-yellow-400",
  "text-green-400",
  "text-teal-400",
  "text-sky-400",
  "text-pink-400",
  "text-lime-400",
];

const BG_COLORS = [
  "bg-red-500/20",
  "bg-orange-500/20",
  "bg-yellow-500/20",
  "bg-green-500/20",
  "bg-teal-500/20",
  "bg-sky-500/20",
  "bg-pink-500/20",
  "bg-lime-500/20",
];

// same name always gives the same color
const hash = (name: string) =>
  [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0);

const Message = ({name, message, createdAt, isHost, isOwn}: MessageProps) => {
  const index = hash(name) % COLORS.length;
  const parsedDate = createdAt != null ? new Date(createdAt) : null;
  const time =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${BG_COLORS[index]}`}
      >
        <div className="flex items-center gap-2">
          <span className={`font-semibold ${COLORS[index]}`}>{name}</span>
          {isHost && (
            <span className="text-xs font-semibold text-purple-400">@host</span>
          )}
        </div>
        <p className="wrap-break-word text-(--foreground)">{message}</p>
        <span className="block text-right text-[10px] text-(--muted)">
          {time}
        </span>
      </div>
    </div>
  );
};

export default Message;