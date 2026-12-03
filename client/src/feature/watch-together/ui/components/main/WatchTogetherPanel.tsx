import { useEffect, useState } from "react";
import { useSocket } from "../../../hooks/useSocket";
import JoinRoom from "../JoinRoom";
import RoomCodeBar from "../RoomCodeBar";
import RoomActions from "./RoomActions";

type Prop = {
  onClose: () => void;
  className: string;
};
const WatchTogetherPanel = ({onClose, className}: Prop) => {
  const {socket, roomId, setRoomId} = useSocket();
  const [copied, setCopied] = useState(false);
  const [join, setJoin] = useState(false);
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);
   const handleCreateRoom = () => {
    socket?.emit("room:create");
  };

   const handleJoinRoom = (requestedRoomId: string) => {
     socket?.emit("room:join-request", {roomId: requestedRoomId});
   };

  useEffect(() => {
    socket?.on("room:created", ({roomId}) => {
      setRoomId(roomId);
      console.log(roomId);
    });
  }, [socket, setRoomId]);

  const handleCopy = async () => {
    if (!roomId) return;
    await navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };


    console.log(roomId)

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

      {roomId && (
        <RoomCodeBar roomId={roomId} handleCopy={handleCopy} copied={copied} />
      )}
      {join && <JoinRoom onJoinRoom={handleJoinRoom} />}

      {roomId && isMessageBoxOpen && <>isMessageBoxOpen</>}
    </aside>
  );
};

export default WatchTogetherPanel;
