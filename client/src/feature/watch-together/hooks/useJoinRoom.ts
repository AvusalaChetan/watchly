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
} from "../events";
import {
  addJoinRequestedMember,
  addMembers,
  removeJoinRequestMember,
} from "../state/socketSlice";
import {useSocket} from "./useSocket";
import { toast } from "react-toastify";

type JoinRequestReceived = {
  userRequest: {
    _id: string;
    user: {username: string};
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
         requesterId: data.userRequest._id,
          username: data.userRequest.user.username,
        }),
      );
    };

    socket?.on(ROOM_JOIN_RECEIVED, handleJoinReceived);

    socket?.on(ROOM_JOIN_ACCEPTED, (data: unknown) => {
      console.log(data);
    });

    return () => {
      socket?.off(ROOM_JOIN_RECEIVED, handleJoinReceived);
      socket?.off(ROOM_JOIN_ACCEPTED);
    };
  }, [socket, dispatch]);

  const handleRoomJoinRequest = (requestedRoomId: string): void => {
    socket?.emit(ROOM_JOIN_REQUEST, {roomId: requestedRoomId});
  };

  const handleAccept = (requestId: string) => {
    const member = joinRequestedMember.find((m) => m.requesterId === requestId);
    if (!member) {
      toast.info(`alredy join in the room ${roomId}`)
      return
    };

    socket?.emit(ROOM_JOIN_ACCEPT, {roomId, requestId});
    dispatch(addMembers({id:requestId, username: member.username}));
    dispatch(removeJoinRequestMember({requesterId:requestId}));
  };

  const handleReject = (requestId: string) => {
    const member = joinRequestedMember.find((m) => m.requesterId === requestId);
    if (!member) return;

    socket?.emit(ROOM_JOIN_REJECTE, {roomId, requestId});
    dispatch(removeJoinRequestMember({requesterId:requestId}));
  };

  return {handleRoomJoinRequest, handleAccept, handleReject};
};
