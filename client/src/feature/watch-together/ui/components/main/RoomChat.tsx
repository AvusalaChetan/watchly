import {useEffect, useRef} from "react";
import {LuSend} from "react-icons/lu";
import {useAppSelector} from "../../../../../app/store/hooks/storeHookes";
import Button from "../../../../../shared/ui/components/Button";
import Input from "../../../../../shared/ui/components/Input";
import {useMessage} from "../../../hooks/useMessage";
import Message from "../Message";

const RoomChat = () => {
  // const {host} = useAppSelector((s) => s.room);
  const user = useAppSelector((s) => s.auth.user);
  const {messages, handleMessage, setInpMsg, inpMsg} = useMessage();
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({top: container.scrollHeight, behavior: "smooth"});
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
          messages.map((m) => {
            return (
              <Message
                key={`${user?.id}` + `${(Math.random() * 6).toFixed(4)}`}
                name={m.user.username}
                message={
                  m?.message ??
                  "We couldn't deliver this message. Check your connection and retry."
                }
                createdAt={
                  m?.createdAt
                    ? new Date(m.createdAt).toLocaleString()
                    : "no time"
                }
                isHost={m.user.id === m.hostId}
                isOwn={m.user.id === user?.id}
              />
            );
          })}
      </div>

      {/* input row */}
      <div className="relative flex shrink-0 items-center gap-2 border-t border-(--border) bg-(--bg)/80 p-2 backdrop-blur">
        <div className="flex-1">
          <Input
            className="w-full rounded-full border border-(--border) bg-black/60 px-4 py-2 text-sm text-(--foreground) placeholder:text-(--muted) focus:border-(--primary) focus:outline-none"
            placeholder="Enter the message"
            onChange={(e) => setInpMsg(e.target.value)}
            value={inpMsg}
          />
        </div>
        <Button
          variant="primary"
          className="size-10 rounded-full! p-0!"
          onClick={() => handleMessage(inpMsg)}
        >
          <LuSend />
        </Button>
      </div>
    </div>
  );
};

export default RoomChat;
