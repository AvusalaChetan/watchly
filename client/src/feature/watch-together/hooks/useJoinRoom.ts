import { useEffect } from "react";
import { ROOM_JOIN_RECEIVED, ROOM_JOIN_REQUEST } from "../events";
import { useSocket } from "./useSocket";

export const useJoinRoom = () => {
  const {socket} = useSocket();

  useEffect(() => {
    const handleJoinReceived = (data: unknown) => {
      console.log("joined data =>", data);
    };

    socket?.on(ROOM_JOIN_RECEIVED, handleJoinReceived);
    return () => {
      socket?.off(ROOM_JOIN_RECEIVED, handleJoinReceived);
    };
  }, [socket]);

  const handleJoinRoom = (requestedRoomId: string): void => {
    socket?.emit(ROOM_JOIN_REQUEST, {roomId: requestedRoomId});
  };

  return {handleJoinRoom};
};
