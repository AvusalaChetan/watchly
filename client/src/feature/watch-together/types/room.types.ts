export type JoinRequestedMember = {
  requesterId: string;
  username: string;
};

export type member = {
  id: string;
  username: string;
};

export type Room = {
  roomId: string | null;
  host: string | null;
  members: member[];
  joinRequestedMember: JoinRequestedMember[];
};
