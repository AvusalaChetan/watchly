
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
  isPlaying: boolean;
  videoId: string | null;
  updatedAt: number;
}
