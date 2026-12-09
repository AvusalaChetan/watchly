import {useEffect} from "react";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";
import {ROOM_CREATE, ROOM_CREATED} from "../events";
import {setRoom} from "../state/socketSlice";
import {useSocket} from "./useSocket";
import type {Room} from "../types/room.types";

export const useCreateRoom = () => {
  const {socket, roomId, members} = useSocket();
  console.log("members", members);
  const dispatch = useAppDispatch();

  useEffect(() => {
    socket?.on(ROOM_CREATED, (data: Room) => {
      console.log("room created",data);
      dispatch(setRoom(data));
    });
  }, [socket, dispatch]);

  const handleCreateRoom = () => {
    socket?.emit(ROOM_CREATE);
  };

  return {roomId, handleCreateRoom};
};
