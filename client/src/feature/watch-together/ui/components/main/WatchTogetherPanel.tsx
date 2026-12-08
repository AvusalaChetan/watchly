import { Fragment, useState } from "react";
import { useAppSelector } from "../../../../../app/store/hooks/storeHookes";
import { useCreateRoom } from "../../../hooks/useCreateRoom";
import { useJoinRoom } from "../../../hooks/useJoinRoom";
import type { JoinRequestedMember } from "../../../types/room.types";
import JoinRoom from "../JoinRoom";
import ReqBar from "../ReqBar";
import RoomCodeBar from "../RoomCodeBar";
import RoomActions from "./RoomActions";
import RoomChat from "./RoomChat";

type Prop = {
  onClose: () => void;
  className: string;
};
const WatchTogetherPanel = ({onClose, className}: Prop) => {
  const [copied, setCopied] = useState(false);
  const [join, setJoin] = useState(false);
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);

  const {roomId, handleCreateRoom} = useCreateRoom();
  const {handleRoomJoinRequest, handleAccept,handleReject} = useJoinRoom();
  
  const {joinRequestedMember} = useAppSelector((s) => s.room);

 const  handleCopy = async () => {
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
      <RoomActions
        setJoin={setJoin}
        handleCreateRoom={handleCreateRoom}
        roomId={roomId}
        onClose={onClose}
        join={join}
        setIsMessageBoxOpen={setIsMessageBoxOpen}
      />

      {roomId &&
        (isMessageBoxOpen ? (
          <RoomChat />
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
                    <Fragment key={member.requesterId}>
                      <ReqBar
                        username={member.username}
                        requesterId={member.requesterId}
                        handleAccept={handleAccept}
                        handleReject={handleReject}
                      />
                    </Fragment>
                  );
                })}
            </div>
          </div>
        ))}

      {join && <JoinRoom onJoinRoom={handleRoomJoinRequest} />}
    </aside>
  );
};

export default WatchTogetherPanel;
