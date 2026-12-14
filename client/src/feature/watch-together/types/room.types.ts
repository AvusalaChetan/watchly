export type JoinRequestedMember = {
  id: string;
  roomId: string;
  user: member;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  updatedAt: string;
};

export type member = {
  id: string;
  username: string;
  // host?:
};

export type Room = {
  roomId: string | null;
  host: member | null;
  members: member[];
  joinRequestedMember: JoinRequestedMember[];
};

export type PbState = {
  time: number;
  isPlaying: boolean;
  videoId: string | null;
  updatedAt: number;
};
