import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { JoinRequestedMember, member, Room } from "../types/room.types";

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
    addMembers: (state, action: PayloadAction<member>) => {
      state.members.push(action.payload);
    },
    addJoinRequestedMember: (
      state,
      action: PayloadAction<Room["joinRequestedMember"][number]>,
    ) => {
      state.joinRequestedMember.push(action.payload);
    },

    removeJoinRequestMember: (
      state,
      action: PayloadAction<Pick<JoinRequestedMember, "requesterId">>,
    ) => {
      state.joinRequestedMember = state.joinRequestedMember.filter(
        (m) => m.requesterId !== action.payload.requesterId,
      );
    },
  },
});

export const {
  setRoom,
  addMembers,
  addJoinRequestedMember,
  removeJoinRequestMember
} = socketSlice.actions;
export default socketSlice.reducer;
