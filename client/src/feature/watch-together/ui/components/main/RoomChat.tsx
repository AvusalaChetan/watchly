import {LuSend} from "react-icons/lu";
import Button from "../../../../../shared/ui/components/Button";
import Input from "../../../../../shared/ui/components/Input";
import Message from "../Message";

const RoomChat = () => {
  
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-b-2xl border border-(--border) bg-[url('/imgs/image.png')] bg-cover bg-center">
      {/* dark overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/75" />

      <div className="relative flex-1 space-y-2 overflow-y-auto p-3">
        <Message
          name="chetan"
          message="hi"
          createdAt={new Date()}
          // isHost={m.userId === host}
          isHost={true}
          // isOwn={m.userId === myId}
          isOwn={true}
        />
      </div>

      {/* input row */}
      <div className="relative flex items-center gap-2 border-t border-(--border) bg-(--bg)/80 p-2 backdrop-blur">
        <div className="flex-1">
          <Input
            className="w-full rounded-full border border-(--border) bg-black/60 px-4 py-2 text-sm text-(--foreground) placeholder:text-(--muted) focus:border-(--primary) focus:outline-none"
            placeholder="Enter the message"
          />
        </div>
        <Button variant="primary" className="size-10 !rounded-full !p-0">
          <LuSend />
        </Button>
      </div>
    </div>
  );
};

export default RoomChat;
