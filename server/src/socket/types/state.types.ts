import type {Types} from "mongoose";

interface TimeSync {
  time: number;
  updatedAt: number;
}

export interface RoomState extends TimeSync {
  hostId: string;
  members: string[];
  playing: boolean;
 
}

export interface PlaybackState extends TimeSync {
  time: number;
  isPlaying: boolean;
  videoId: string | null;
  updatedAt: number;
}
