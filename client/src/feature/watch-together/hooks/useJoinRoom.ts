import {useEffect} from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import {
  ROOM_JOIN_ACCEPTE,
  ROOM_JOIN_ACCEPTED,
  ROOM_JOIN_RECEIVED,
  ROOM_JOIN_REQUEST,
} from "../events";
import {addJoinRequestedMember} from "../state/socketSlice";
import {useSocket} from "./useSocket";

type JoinRequestReceived = {
  userRequest: {
    _id: string;
    user: {username: string};
  };
};

export const useJoinRoom = () => {
  const {socket} = useSocket();
  const dispatch = useAppDispatch();
  const {roomId} = useAppSelector((s) => s.room);

  useEffect(() => {
    const handleJoinReceived = (data: JoinRequestReceived) => {
      console.log("joined data =>", data);
      dispatch(
        addJoinRequestedMember({
          requestId: data.userRequest._id,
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
    console.log("accepted", requestId);
    socket?.emit(ROOM_JOIN_ACCEPTE, {roomId, requestId});
  };

  return {handleRoomJoinRequest, handleAccept};
};
