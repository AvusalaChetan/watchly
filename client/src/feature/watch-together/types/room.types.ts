export type JoinRequestedMember = {
  requestId: string;
  username: string;
};

export type Room = {
  roomId: string | null;
  host: string | null;
  members: string[];
  joinRequestedMember: JoinRequestedMember[];
  
};
