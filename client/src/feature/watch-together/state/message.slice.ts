import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export type message = {
  roomId: string | null;
  user: {id: string; username: string,isHost:boolean};
  message: string ;
  createdAt: string | number | null;
  hostId:string | null
};

type msgType = {
  message: message;
  messages: message[];
};

const messageState: msgType = {
  message: {
    roomId: null,
    user: {id: "", username: "",isHost:false},
    message: "",
    createdAt: null,
    hostId:null
  },
  messages: [],
};

const messageSlice = createSlice({
  name: "message",
  initialState: messageState,
  reducers: {
    setMessage: (state, action: PayloadAction<Pick<msgType, "message">>) => {
      state.message = action.payload.message;
    },
    setMessages: (state, action: PayloadAction<Pick<msgType, "message">>) => {
      state.messages.push(action.payload.message);
    },
  },
});

export const {setMessage,setMessages} = messageSlice.actions;
export default messageSlice.reducer;
