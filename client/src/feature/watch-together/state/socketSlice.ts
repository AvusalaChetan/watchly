import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Room } from "../types/room.types";

const initialState: Room = {
  roomId: null,
  host: null,
  members: [],
};

const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    setRoom: (state, action: PayloadAction<Room>) => {
      state.roomId = action.payload.roomId;
      state.host = action.payload.host;
      state.members = action.payload.members;
    },
    setMembers: (state, action: PayloadAction<Pick<Room, "members">>) => {
      state.members = [...action.payload.members];
    },
  },
});

export const {setRoom,setMembers} = socketSlice.actions;
export default socketSlice.reducer;
