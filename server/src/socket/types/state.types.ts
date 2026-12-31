
interface TimeSync {
  time: number;
  updatedAt: number;
}

export interface RoomState extends TimeSync {
  hostUsername: string ;
  hostId: string;
  members: string[];
  playing: boolean;
 
}

export interface PlaybackState extends TimeSync {
  isPlaying: boolean;
  videoId: string | null;
  updatedAt: number;
}


    // room.set(roomId, {
    //   hostId: user._id.toString(),
    //   members: [user._id.toString()],
    //   playing: false,
    //   
    // });