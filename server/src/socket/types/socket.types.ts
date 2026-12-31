import type { PlaybackState } from "./state.types.js";

 
export type UserRequest = {
  id: string;
  roomId: string;
  user: {
    id: string;
    username: string;
  };
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  updatedAt: string;
};

export type JoinRequestPayload = {
  userRequest: UserRequest;
};

export interface ClientToServerEvents {
  "room:create": () => void;
  "room:join-request": (data: {roomId: string}) => void;
  "room:join": (data: {roomId: string; requestId: string}) => void;
  "room:join-accepted": (data: {roomId: string; requestId: string}) => void;
  "room:join-rejected": (data: {roomId: string; requestId: string}) => void;
}

export interface ServerToClientEvents {
  "room:created": (data: {roomId: string}) => void;
  "room:leave": (data: {roomId: string}) => void;
  "room:join-request": (data: JoinRequestPayload) => void;
  "room:join-accepted": (data: {
    roomId?: string;
    host?: {id: string; username: string};
    members?: {id: string; username: string}[];
    member?: {id: string; username: string};
    message: string;
    pbState?: PlaybackState | null;
  }) => void;
}

export interface InterServerEvents {}


 