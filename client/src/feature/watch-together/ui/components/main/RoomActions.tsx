import type {Dispatch, SetStateAction} from "react";
import {LuX} from "react-icons/lu";
import Button from "../../../../../shared/ui/components/Button";

type RoomActionsProps = {
  roomId: string | null;
  handleCreateRoom: () => void;
  setJoin: Dispatch<SetStateAction<boolean>>;
  onClose: () => void;
  join: boolean;
  setIsMessageBoxOpen: Dispatch<SetStateAction<boolean>>;
};

const RoomActions = ({
  roomId,
  handleCreateRoom,
  setJoin,
  onClose,
  join,
  setIsMessageBoxOpen,
}: RoomActionsProps) => {
  const showMessageBox = () => {
    setIsMessageBoxOpen((isOpen) => !isOpen);
    setJoin(false);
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
        {!join && (
          <Button className="rounded-lg px-3 py-2" onClick={handleCreateRoom}>
            Create
          </Button>
        )}
        {!roomId && (
          <Button
            className="rounded-lg bg-green-500 px-3 py-2 hover:bg-green-600"
            onClick={() => setJoin((value) => !value)}
          >
            Join
          </Button>
        )}

        {roomId && (
          <Button
            className="rounded-lg bg-(--success) hover:bg-(--success-hover) px-3 py-2 capitalize"
            onClick={showMessageBox}
          >
            chat room
          </Button>
        )}

        <Button variant="icon" onClick={onClose}>
          <LuX />
        </Button>
      </div>
    </div>
  );
};

export default RoomActions;
