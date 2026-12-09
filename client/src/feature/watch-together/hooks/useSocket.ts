import { useEffect, useState } from "react";
import { io, type Socket } from "socket.io-client";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import { JOIN_REQUESTS_SYNC } from "../events";
import { setJoinRequests } from "../state/socketSlice";

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const {accessToken} = useAppSelector((s) => s.auth);
  const {roomId, host, members} = useAppSelector((s) => s.room);
  const dispatch = useAppDispatch();
console.log("members", members);
  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      auth: {token: accessToken, roomId},
    });
    
    socket.connect();
    setSocket(socket);
    if (roomId) sessionStorage.setItem("roomId", roomId);

    socket.on(JOIN_REQUESTS_SYNC, (list) => {
      console.log(list)
     dispatch(setJoinRequests(list))
    });

    return () => {
      socket.disconnect();
    };
  }, [accessToken, roomId,dispatch]);

  return {socket, roomId, host, members};
};
