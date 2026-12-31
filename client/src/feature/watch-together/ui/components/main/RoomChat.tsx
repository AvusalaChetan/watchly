import { useEffect, useRef } from "react";
import { LuSend } from "react-icons/lu";
import { useAppSelector } from "../../../../../app/store/hooks/storeHookes";
import Button from "../../../../../shared/ui/components/Button";
import Input from "../../../../../shared/ui/components/Input";
import { useMessage } from "../../../hooks/useMessage";
import Message from "../Message";

const RoomChat = () => {
  const user = useAppSelector((s) => s.auth.user);
  const { messages, handleMessage, setInpMsg, inpMsg } = useMessage();
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-b-2xl border border-(--border) bg-[url('/imgs/image.png')] bg-cover bg-center">
      {/* dark overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/75" />

      <div
        ref={messagesContainerRef}
        className="relative min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-2 sm:p-3"
      >
        {messages.length > 0 &&
          messages.map((m, idx) => {
            return (
              <Message
                key={`${m.user.id}-${m.createdAt ?? "pending"}-${idx}`}
                name={m.user.username}
                message={
                  m?.message ??
                  "We couldn't deliver this message. Check your connection and retry."
                }
                createdAt={m?.createdAt ?? null}
                isHost={m.user.id === m.hostId}
                isOwn={m.user.id === user?.id}
              />
            );
          })}
      </div>

      {/* input row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleMessage(inpMsg);
        }}
        className="relative flex shrink-0 items-center gap-2 border-t border-(--border) bg-(--bg)/80 p-2 backdrop-blur"
      >
        <div className="flex-1">
          <Input
            className="w-full rounded-full border border-(--border) bg-black/60 px-4 py-2 text-sm text-(--foreground) placeholder:text-(--muted) focus:border-(--primary) focus:outline-none"
            placeholder="Enter the message"
            onChange={(e) => setInpMsg(e.target.value)}
            value={inpMsg}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          disabled={!inpMsg.trim()}
          aria-label="Send message"
          className="size-10 rounded-full! p-0!"
        >
          <LuSend />
        </Button>
      </form>
    </div>
  );
};

export default RoomChat;
