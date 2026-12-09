import {useEffect} from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import {
  ROOM_JOIN_ACCEPT,
  ROOM_JOIN_ACCEPTED,
  ROOM_JOIN_RECEIVED,
  ROOM_JOIN_REJECTE,
  ROOM_JOIN_REQUEST,
  ROOM_LEAVE,
  ROOM_CLOSED,
} from "../events";
import {
  addJoinRequestedMember,
  addMembers,
  removeJoinRequestMember,
  clearRoom,
  setRoom,
} from "../state/socketSlice";
import {useSocket} from "./useSocket";
import { toast } from "react-toastify";

type JoinRequestReceived = {
  userRequest: {
    id: string;
    roomId: string;
    user: {id: string; username: string};
    status: "pending" | "accepted" | "rejected";
    createdAt: string;
    updatedAt: string;
  };
};

export const useJoinRoom = () => {
  const {socket} = useSocket();
  const dispatch = useAppDispatch();
  const {roomId, joinRequestedMember} = useAppSelector((s) => s.room);

  console.log("join request member",joinRequestedMember); 

  useEffect(() => {
    const handleJoinReceived = (data: JoinRequestReceived) => {
      console.log("joined data =>", data);
      dispatch(
        addJoinRequestedMember({
          id: data.userRequest.id,
          roomId: data.userRequest.roomId,
          user: data.userRequest.user,
          status: data.userRequest.status,
          createdAt: data.userRequest.createdAt,
          updatedAt: data.userRequest.updatedAt,
        }),
      );
    };
    const handleRoomClosed = () => {
      dispatch(clearRoom());
    };
    const handleRoomLeave = (data: {message: string}) => {
      toast.info(data.message);
    };

    socket?.on(ROOM_JOIN_RECEIVED, handleJoinReceived);
    socket?.on(ROOM_CLOSED, handleRoomClosed);
    socket?.on(ROOM_LEAVE, handleRoomLeave);

    socket?.on(ROOM_JOIN_ACCEPTED, (data: unknown) => {
      if (
        typeof data === "object" &&
        data !== null &&
        "roomId" in data &&
        typeof data.roomId === "string"
      ) {
        dispatch(setRoom({
          roomId: data.roomId,
          host: null,
          members: [],
        }));
      }
    });

    return () => {
      socket?.off(ROOM_JOIN_RECEIVED, handleJoinReceived);
      socket?.off(ROOM_JOIN_ACCEPTED);
      socket?.off(ROOM_CLOSED, handleRoomClosed);
      socket?.off(ROOM_LEAVE, handleRoomLeave);
    };
  }, [socket, dispatch]);

  const handleRoomJoinRequest = (requestedRoomId: string): void => {
    socket?.emit(ROOM_JOIN_REQUEST, {roomId: requestedRoomId});
  };

  const handleAccept = (requestId: string) => {
    const member = joinRequestedMember.find((m) => m.id === requestId);
    if (!member) {
      toast.info(`alredy join in the room ${roomId}`)
      return
    };

    socket?.emit(ROOM_JOIN_ACCEPT, {roomId, requestId});
    dispatch(addMembers(member.user));
    dispatch(removeJoinRequestMember({id: requestId}));
  };

  const handleReject = (requestId: string) => {
    const member = joinRequestedMember.find((m) => m.id === requestId);
    if (!member) return;

    socket?.emit(ROOM_JOIN_REJECTE, {roomId, requestId});
    dispatch(removeJoinRequestMember({id: requestId}));
  };

  const handleLeaveRoom = () => {
    if (!roomId) return;
    socket?.emit(ROOM_LEAVE, {roomId});
    console.log('room leved')
    dispatch(clearRoom());
  };

  return {handleRoomJoinRequest, handleAccept, handleReject, handleLeaveRoom};
};
