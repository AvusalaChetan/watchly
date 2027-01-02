import { useEffect } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import { toastInfo } from "../../../shared/utils/toast";
import {
  ROOM_CLOSED,
  ROOM_JOIN_ACCEPT,
  ROOM_JOIN_ACCEPTED,
  ROOM_JOIN_RECEIVED,
  ROOM_JOIN_REJECTE,
  ROOM_JOIN_REQUEST,
  ROOM_LEAVE,
} from "../events";
import {
  addJoinRequestedMember,
  addMembers,
  clearRoom,
  removeJoinRequestMember,
  setRoom,
} from "../state/socketSlice";
import { useSocket } from "./useSocket";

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

export const useRoomActions = () => {
  const {socket} = useSocket();
  const dispatch = useAppDispatch();
  const {roomId, joinRequestedMember} = useAppSelector((s) => s.room);

  useEffect(() => {
    const handleJoinReceived = (data: JoinRequestReceived) => {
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
      toastInfo(`${data.userRequest.user.username} has requested to join the room.`);
    };
    const handleRoomClosed = () => {
      toastInfo("Room has been closed by the host.");
      dispatch(clearRoom());
    };
    const handleRoomLeave = (data: {message: string}) => {
      toastInfo(data.message);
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
        dispatch(
          setRoom({
            roomId: data.roomId,
            host: null,
            members: [],
          }),
        );
        toastInfo("You have been accepted into the room.");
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
      toastInfo("You've already joined this room.");
      return;
    }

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

    dispatch(clearRoom());
  };

  return {
    requestToJoinRoom: handleRoomJoinRequest,
    acceptJoinRequest: handleAccept,
    rejectJoinRequest: handleReject,
    leaveRoom: handleLeaveRoom,
  };
};
