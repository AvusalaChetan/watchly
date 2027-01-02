import {useEffect} from "react";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";
import {toastSuccess} from "../../../shared/utils/toast";
import {ROOM_CREATE, ROOM_CREATED} from "../events";
import {setRoom} from "../state/socketSlice";
import type {Room} from "../types/room.types";
import {useSocket} from "./useSocket";

export const useCreateRoom = () => {
  const {socket, roomId} = useSocket();

  const dispatch = useAppDispatch();

  useEffect(() => {
    socket?.on(ROOM_CREATED, (data: Room) => {
      console.log("ROOM_CREATED ==> ", data);
      dispatch(setRoom(data));
      toastSuccess("Room created successfully.");
    });
  }, [socket, dispatch]);

  const handleCreateRoom = () => {
    socket?.emit(ROOM_CREATE);
  };

  return {roomId, handleCreateRoom};
};
