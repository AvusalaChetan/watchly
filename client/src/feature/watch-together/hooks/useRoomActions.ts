import { useEffect } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import { showAppError, toastInfo } from "../../../shared/utils/helpers/toast";
import {
  ERROR,
  ROOM_CLOSED,
  ROOM_JOIN_ACCEPT,
  ROOM_JOIN_ACCEPTED,
  ROOM_JOIN_RECEIVED,
  ROOM_JOIN_REJECTE,
  ROOM_JOIN_REJECTED,
  ROOM_JOIN_REQUEST,
  ROOM_LEAVE,
} from "../events";
import {
  addJoinRequestedMember,
  addMembers,
  clearRoom,
  removeJoinRequestMember,
  removeMember,
  setPlaybackState,
  setRoom,
} from "../state/socketSlice";
import type { member, PbState } from "../types/room.types";
import { useSocket } from "./useSocket";

type JoinAcceptedPayload = {
  roomId?: string;
  host?: member | null;
  members?: member[];
  member?: member;
  pbState?: PbState | null;
  message?: string;
};

type JoinRequestReceived = {
  userRequest: {
    id: string;
    roomId: string;
    user: { id: string; username: string };
    status: "pending" | "accepted" | "rejected";
    createdAt: string;
    updatedAt: string;
  };
};

export const useRoomActions = () => {
  const { socket } = useSocket();
  const dispatch = useAppDispatch();
  const { roomId, joinRequestedMember } = useAppSelector((s) => s.room);
  const { user } = useAppSelector((s) => s.auth);

  // listing from server
  useEffect(() => {
    const handleJoinReceived = (data: JoinRequestReceived) => {
      console.log("Join request received: ", data);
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

    const handleRoomClosed = (data?: { message?: string }) => {
      if (!roomId) return;
      dispatch(clearRoom({ roomId }));
      toastInfo(data?.message ?? "Room was closed");
    };

    const handleRoomLeave = (data?: { userId?: string; message?: string }) => {
      if (!roomId) return;
      if (data?.userId) {
        dispatch(removeMember({ id: data.userId }));
      }
      if (data?.message) {
        toastInfo(data.message);
      }
    };

    const handleJoinRejected = (data?: { message?: string }) => {
      toastInfo(data?.message ?? "Your join request was rejected");
    };

    const handleError = (data?: { message?: string }) => {
      if (data?.message) {
        showAppError(data.message);
      }
    };

    const handleJoinAccepted = (data: JoinAcceptedPayload) => {
      if (data?.roomId) {
        dispatch(
          setRoom({
            roomId: data.roomId,
            host: data.host ?? null,
            members: Array.isArray(data.members) ? data.members : [],
          }),
        );
        if (data?.pbState) {
          dispatch(setPlaybackState(data.pbState));
        }
        return;
      }

      if (data?.member) {
        dispatch(addMembers(data.member));
      }
      if (data?.message) {
        toastInfo(data.message);
      }
    };

    socket?.on(ROOM_JOIN_RECEIVED, handleJoinReceived);
    socket?.on(ROOM_CLOSED, handleRoomClosed);
    socket?.on(ROOM_LEAVE, handleRoomLeave);
    socket?.on(ROOM_JOIN_ACCEPTED, handleJoinAccepted);
    socket?.on(ROOM_JOIN_REJECTED, handleJoinRejected);
    socket?.on(ERROR, handleError);

    return () => {
      socket?.off(ROOM_JOIN_RECEIVED, handleJoinReceived);
      socket?.off(ROOM_JOIN_ACCEPTED, handleJoinAccepted);
      socket?.off(ROOM_JOIN_REJECTED, handleJoinRejected);
      socket?.off(ROOM_CLOSED, handleRoomClosed);
      socket?.off(ROOM_LEAVE, handleRoomLeave);
      socket?.off(ERROR, handleError);
    };
  }, [socket, dispatch,roomId]);

  const handleRoomJoinRequest = (requestedRoomId: string): void => {
    const trimmedRoomId = requestedRoomId.trim();
    if (!trimmedRoomId) {
      toastInfo("Room ID is required to join a room.");
      return;
    }

    if (roomId && roomId === trimmedRoomId) {
      toastInfo("You've already joined this room.");
      return;
    }

    socket?.emit(ROOM_JOIN_REQUEST, { roomId: trimmedRoomId });
  };

  const handleAccept = (requestId: string) => {
    if (!roomId) return;
    const member = joinRequestedMember.find((m) => m.id === requestId);
    if (!member) {
      toastInfo("Join request not found.");
      return;
    }

    socket?.emit(ROOM_JOIN_ACCEPT, { roomId, requestId });
    dispatch(addMembers(member.user));
    dispatch(removeJoinRequestMember({ id: requestId }));
  };

  const handleReject = (requestId: string) => {
    if (!roomId) return;
    const member = joinRequestedMember.find((m) => m.id === requestId);
    if (!member) return;

    socket?.emit(ROOM_JOIN_REJECTE, { roomId, requestId });
    dispatch(removeJoinRequestMember({ id: requestId }));
  };

  const handleLeaveRoom = () => {
    if (!roomId) return;
    socket?.emit(ROOM_LEAVE, { roomId });
    toastInfo(`${user?.name} left the room `);
    dispatch(clearRoom({ roomId }));
  };

  return {
    requestToJoinRoom: handleRoomJoinRequest,
    acceptJoinRequest: handleAccept,
    rejectJoinRequest: handleReject,
    leaveRoom: handleLeaveRoom,
  };
};
