import type {Dispatch, SetStateAction} from "react";
import {LuLogOut, LuMessageCircle, LuX} from "react-icons/lu";
import Button from "../../../../../shared/ui/components/Button";

type RoomActionsProps = {
  roomId: string | null;
  handleCreateRoom: () => void;
  handleLeaveRoom: () => void;
  setJoin: Dispatch<SetStateAction<boolean>>;
  onClose: () => void;
  join: boolean;
  setIsMessageBoxOpen: Dispatch<SetStateAction<boolean>>;
  isMessageBoxOpen: boolean;
};

const RoomActions = ({
  roomId,
  handleCreateRoom,
  handleLeaveRoom,
  setJoin,
  onClose,
  join,
  setIsMessageBoxOpen,
  isMessageBoxOpen,
}: RoomActionsProps) => {
  const showMessageBox = () => {
    setIsMessageBoxOpen((isOpen) => !isOpen);
    setJoin(false);
  };

  const toggleJoin = () => {
    setJoin((value) => !value);
    setIsMessageBoxOpen(false);
  };

  return (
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
        {!roomId && (
          <>
            {!join && (
              <Button
                type="button"
                className="rounded-lg px-3 py-2"
                onClick={handleCreateRoom}
              >
                Create
              </Button>
            )}
            <Button
              type="button"
              className="rounded-lg bg-green-500 px-3 py-2 hover:bg-green-600"
              onClick={toggleJoin}
              aria-pressed={join}
            >
              {join ? "Cancel" : "Join"}
            </Button>
          </>
        )}

        {roomId && (
          <>
            <Button
              type="button"
              className="rounded-lg bg-(--success) px-3 py-2 
              hover:bg-(--success-hover)"
              onClick={showMessageBox}
              aria-pressed={isMessageBoxOpen}
            >
              <LuMessageCircle className="mr-1.5 inline-block size-4" />
              {isMessageBoxOpen ? "Room" : "Chat"}
            </Button>
            <Button
              type="button"
              variant="icon"
              onClick={handleLeaveRoom}
              aria-label="Leave room"
              title="Leave room"
              className="rounded-lg border border-red-500/40 px-2.5 py-2 text-red-400 hover:bg-red-500/10"
            >
              <LuLogOut className="size-4" />
            </Button>
          </>
        )}

        <Button variant="icon" onClick={onClose} aria-label="Close panel" title="Close panel">
          <LuX />
        </Button>
      </div>
    </div>
  );
};

export default RoomActions;
