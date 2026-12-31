import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {JoinRequestedMember, member, Room} from "../types/room.types";

const initialState: Room = {
  roomId:
    JSON.parse(sessionStorage.getItem("roomId") ?? "null")?.roomId ?? null,
  host: JSON.parse(sessionStorage.getItem("roomId") ?? "null")?.host ?? null,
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
    setJoinRequests: (state, action: PayloadAction<JoinRequestedMember[]>) => {
      state.joinRequestedMember = action.payload;
    },
    clearRoom: (state) => {
      state.roomId = null;
      state.host = null;
      state.members = [];
      state.joinRequestedMember = [];
      sessionStorage.removeItem("roomId");
    },
    removeJoinRequestMember: (
      state,
      action: PayloadAction<Pick<JoinRequestedMember, "id">>,
    ) => {
      state.joinRequestedMember = state.joinRequestedMember.filter(
        (m) => m.id !== action.payload.id,
      );
    },
  },
});

export const {
  setRoom,
  addMembers,
  addJoinRequestedMember,
  removeJoinRequestMember,
  setJoinRequests,
  clearRoom,
} = socketSlice.actions;
export default socketSlice.reducer;
