import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {
  JoinRequestedMember,
  member,
  PbState,
  Room,
} from "../types/room.types";

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

type StoredSession = {roomId?: string | null; host?: member | null};
const storedSession = safeParse<StoredSession>(sessionStorage.getItem("roomId"));
const initialRoomId = storedSession?.roomId ?? null;

type RoomSliceState = Room & {
  playbackStates: PbState | null;
};

const initialState: RoomSliceState = {
  roomId: initialRoomId,
  host: storedSession?.host ?? null,
  members: [],
  joinRequestedMember: [],
  playbackStates: initialRoomId
    ? safeParse<PbState>(localStorage.getItem(initialRoomId))
    : null,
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
      if (action.payload.roomId) {
        sessionStorage.setItem(
          "roomId",
          JSON.stringify({
            roomId: action.payload.roomId,
            host: action.payload.host,
          }),
        );
      }
    },

    setPlaybackState: (state, action: PayloadAction<PbState | null>) => {
      state.playbackStates = action.payload;
      if (state.roomId ) {
        if (action.payload) {
          localStorage.setItem(state.roomId, JSON.stringify(action.payload));
        } else {
          localStorage.removeItem(state.roomId);
        }
      }
    },

    addMembers: (state, action: PayloadAction<member>) => {
      if (!state.members.some((m) => m.id === action.payload.id)) {
        state.members.push(action.payload);
      }
    },
    removeMember: (state, action: PayloadAction<Pick<member, "id">>) => {
      state.members = state.members.filter((m) => m.id !== action.payload.id);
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
    
    clearRoom: (state,action:PayloadAction<{roomId:string}>) => {
      
      if (action.payload.roomId) {
        localStorage.removeItem(action.payload.roomId);
      }
      state.roomId = null;
      state.host = null;
      state.members = [];
      state.joinRequestedMember = [];
      state.playbackStates = null;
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
  setPlaybackState,
  addMembers,
  removeMember,
  addJoinRequestedMember,
  removeJoinRequestMember,
  setJoinRequests,
  clearRoom,
} = socketSlice.actions;
export default socketSlice.reducer;
