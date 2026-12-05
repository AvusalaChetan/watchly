import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Room } from "../types/room.types";

const initialState: Room = {
  roomId: null,
  host: null,
  members: [],
  joinRequestedMember: [],
};

const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    setRoom: (
      state,
      action: PayloadAction<Omit<Room, "joinRequestedMember">>,
    ) => {
      state.roomId = action.payload.roomId;
      state.host = action.payload.host;
      state.members = action.payload.members;
    },
    setMembers: (state, action: PayloadAction<Pick<Room, "members">>) => {
      state.members = [...action.payload.members];
    },
    addJoinRequestedMember: (
      state,
      action: PayloadAction<Room["joinRequestedMember"][number]>,
    ) => {
      state.joinRequestedMember.push(action.payload);
    },
  },
});

export const {setRoom, setMembers, addJoinRequestedMember} = socketSlice.actions;
export default socketSlice.reducer;
