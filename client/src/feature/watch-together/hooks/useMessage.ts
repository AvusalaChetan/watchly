import {useEffect, useState} from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../app/store/hooks/storeHookes";
import {MESSAGE} from "../events";
import {setMessage, setMessages, type message} from "../state/message.slice";
import {useSocket} from "./useSocket";

export const useMessage = () => {
  const {socket, roomId} = useSocket();
  const [inpMsg, setInpMsg] = useState("");
  const {message, messages} = useAppSelector((s) => s.message);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const messageHandler = (data: message) => {
      console.log(data);
      dispatch(setMessage({message: data}));
      dispatch(setMessages({message: data}));
    };
    socket?.on(MESSAGE, messageHandler);

    return () => {
      socket?.off(MESSAGE, messageHandler);
    };
  }, [socket, dispatch]);

  const handleMessage = (rawMsg: string) => {
    const trimmed = rawMsg.trim();
    if (!roomId || !trimmed) return;
    socket?.emit(MESSAGE, {roomId, message: trimmed});
    setInpMsg("");
  };

  return {message, messages, setInpMsg, handleMessage, inpMsg};
};
