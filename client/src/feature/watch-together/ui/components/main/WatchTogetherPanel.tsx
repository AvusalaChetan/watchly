import { useState } from "react";
import { useAppSelector } from "../../../../../app/store/hooks/storeHookes";
import { useCreateRoom } from "../../../hooks/useCreateRoom";
import { useRoomActions } from "../../../hooks/useRoomActions";
import type { JoinRequestedMember } from "../../../types/room.types";
import JoinRoom from "../JoinRoom";
import ReqBar from "../ReqBar";
import RoomCodeBar from "../RoomCodeBar";
import RoomActions from "./RoomActions";
import RoomChat from "./RoomChat";
import { toastError } from "../../../../../shared/utils/helpers/toast";

type Prop = {
  onClose: () => void;
  className: string;
};
const WatchTogetherPanel = ({onClose, className}: Prop) => {
  const [copied, setCopied] = useState(false);
  const [join, setJoin] = useState(false);
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);

  const {roomId, handleCreateRoom} = useCreateRoom();
  const {
    requestToJoinRoom,
    acceptJoinRequest,
    rejectJoinRequest,
    leaveRoom,
  } = useRoomActions();

  const {joinRequestedMember} = useAppSelector((s) => s.room);

  const handleCopy = async () => {
    if (!roomId) return;
  try {
     await navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500); 
  } catch (error) {
    toastError((error as Error).message)
  }
  };
  
  return (
    <aside
      aria-label="Chat"
      className={`flex h-96 min-h-80 flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-lg shadow-black/10 lg:h-full ${className}`}
    >
      <RoomActions
        setJoin={setJoin}
        handleCreateRoom={handleCreateRoom}
        handleLeaveRoom={leaveRoom}
        roomId={roomId}
        onClose={onClose}
        join={join}
        isMessageBoxOpen={isMessageBoxOpen}
        setIsMessageBoxOpen={setIsMessageBoxOpen}
      />

      {roomId &&
        (isMessageBoxOpen ? (
          <div className="flex min-h-0 w-full flex-1 flex-col">
            <RoomChat />
          </div>
        ) : (
          <div className=" h-full rounded-b-2xl ">
            <RoomCodeBar
              roomId={roomId}
              handleCopy={handleCopy}
              copied={copied}
            />
            <div className=" h-[80%]  w-full flex flex-col items-center pt-2 px-5 gap-2 overflow-y-scroll">
              {joinRequestedMember.length > 0 &&
                joinRequestedMember.map((member: JoinRequestedMember) => {
                  return (
                       <ReqBar
                      key={member.id}
                        username={member.user.username}
                        requestId={member.id}
                        handleAccept={acceptJoinRequest}
                        handleReject={rejectJoinRequest}
                      />
                   );
                })}
            </div>
          </div>
        ))}

      {join && <JoinRoom onJoinRoom={requestToJoinRoom} />}
    </aside>
  );
};

export default WatchTogetherPanel;
