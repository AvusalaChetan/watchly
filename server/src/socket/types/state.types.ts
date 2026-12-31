
interface TimeSync {
  time: number;
  updatedAt: number;
}

export interface RoomMember {
  id: string;
  username: string;
}

export interface RoomState extends TimeSync {
  hostId: string;
  hostUsername: string;
  members: string[];
  memberDetails: RoomMember[];
  playing: boolean;
}

export interface PlaybackState extends TimeSync {
  isPlaying: boolean;
  videoId: string | null;
  updatedAt: number;
}
