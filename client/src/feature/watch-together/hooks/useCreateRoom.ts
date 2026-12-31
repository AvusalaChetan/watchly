import {useEffect} from "react";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";
import {ROOM_CREATE, ROOM_CREATED} from "../events";
import {setRoom} from "../state/socketSlice";
import {useSocket} from "./useSocket";
import type {Room} from "../types/room.types";
import {toastInfo} from "../../../shared/utils/helpers/toast";

export const useCreateRoom = () => {
  const {socket, roomId} = useSocket();
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    const handleRoomCreated = (data: Room) => {
      console.log("room created ==> ", data);
      dispatch(setRoom(data));
      toastInfo("Room created successfully.");
    };

    socket?.on(ROOM_CREATED, handleRoomCreated);

    return () => {
      socket?.off(ROOM_CREATED, handleRoomCreated);
    };
  }, [socket, dispatch]);

  const handleCreateRoom = () => {
    socket?.emit(ROOM_CREATE);
  };

  return {roomId, handleCreateRoom};
};
