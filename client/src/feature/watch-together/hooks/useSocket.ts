import {useEffect, useState} from "react";
import {io, type Socket} from "socket.io-client";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import {JOIN_REQUESTS_SYNC} from "../events";
import {setJoinRequests} from "../state/socketSlice";

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const {accessToken} = useAppSelector((s) => s.auth);
  const {roomId, host, members} = useAppSelector((s) => s.room);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      auth: {token: accessToken, roomId},
    });

    socket.connect();
    setSocket(socket);

    if (roomId) {
      sessionStorage.setItem("roomId", JSON.stringify({roomId, host}));
    }

    socket.on(JOIN_REQUESTS_SYNC, (list) => {
      dispatch(setJoinRequests(list));
    });

    return () => {
      socket.disconnect();
    };
  }, [accessToken, roomId, dispatch, host]);

  return {socket, roomId, host, members};
};
