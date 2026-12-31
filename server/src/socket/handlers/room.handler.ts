import type {Server, Socket} from "socket.io";
import requestModel from "../../models/request.model.js";
import {getRoomId} from "../../utils/getRoomId.js";
import {
  ERROR,
  ROOM_CLOSED,
  ROOM_CREATE,
  ROOM_CREATED,
  ROOM_JOIN_ACCEPT,
  ROOM_JOIN_ACCEPTED,
  ROOM_JOIN_RECEIVED,
  ROOM_JOIN_REJECTE,
  ROOM_JOIN_REJECTED,
  ROOM_JOIN_REQUEST,
  ROOM_LEAVE,
} from "../event.js";
import {playbackStates} from "../state/playbackStates.js";
import {room} from "../state/rooms.js";

const DISCONNECT_GRACE_MS = 15_000;
const pendingDisconnects = new Map<string, NodeJS.Timeout>();

type LeaveReason = "left" | "disconnected";

async function removeMemberOrCloseRoom({
  io,
  roomId,
  userId,
  username,
  reason,
}: {
  io: Server;
  roomId: string;
  userId: string;
  username: string;
  reason: LeaveReason;
}) {
  const r = room.get(roomId);
  if (!r) return;

  if (r.hostId.toString() === userId) {
    io.to(roomId).emit(ROOM_CLOSED, {
      message:
        reason === "disconnected"
          ? "Host disconnected and the room was closed"
          : "Host left the room and the room was closed",
    });

    io.in(roomId).socketsLeave(roomId);
    room.delete(roomId);
    playbackStates.delete(roomId);
    await requestModel.deleteMany({roomId});
    return;
  }

  if (!r.members.includes(userId)) return;

  r.members = r.members.filter((memberId: string) => memberId !== userId);
  r.memberDetails = r.memberDetails.filter((m) => m.id !== userId);
  await requestModel.deleteOne({roomId, user: userId});
  io.in("user:" + userId).socketsLeave(roomId);

  if (r.members.length === 0) {
    room.delete(roomId);
    playbackStates.delete(roomId);
    await requestModel.deleteMany({roomId});
    return;
  }

  io.to(roomId).emit(ROOM_LEAVE, {
    userId,
    message:
      reason === "disconnected"
        ? `${username} disconnected from the room`
        : `${username} has left the room`,
  });
}

export function cancelPendingDisconnect(userId: string) {
  const timer = pendingDisconnects.get(userId);
  if (!timer) return;
  clearTimeout(timer);
  pendingDisconnects.delete(userId);
}

export async function scheduleDisconnectCleanup(io: Server, socket: Socket) {
  const user = socket.data?.user;
  if (!user?._id) return;

  const userId: string = user._id.toString();

  try {
    const remaining = await io.in("user:" + userId).fetchSockets();
    if (remaining.length > 0) return;
  } catch (error) {
    console.error("Failed to check active sockets on disconnect", error);
    return;
  }

  cancelPendingDisconnect(userId);

  const timer = setTimeout(async () => {
    pendingDisconnects.delete(userId);

    try {
      const activeSockets = await io.in("user:" + userId).fetchSockets();
      if (activeSockets.length > 0) return;

      const joinedRooms = Array.from(room.entries()).filter(
        ([, r]) => r.hostId.toString() === userId || r.members.includes(userId),
      );

      for (const [roomId] of joinedRooms) {
        await removeMemberOrCloseRoom({
          io,
          roomId,
          userId,
          username: user.username,
          reason: "disconnected",
        });
      }
    } catch (error) {
      console.error("Disconnect room cleanup failed", error);
    }
  }, DISCONNECT_GRACE_MS);

  // Don't keep the Node process alive solely for an idle disconnect grace timer.
  timer.unref();
  pendingDisconnects.set(userId, timer);
}

export function registerRoomHandlers(io: Server, socket: Socket) {
  const {user} = socket.data;
  socket.join("user:" + user._id.toString());

  socket.on(ROOM_CREATE, () => {
    const roomId = getRoomId();
    const now = Date.now();

    room.set(roomId, {
      hostId: user._id.toString(),
      hostUsername: user.username.trim(),
      members: [user._id.toString()],
      memberDetails: [
        {id: user._id.toString(), username: user.username.trim()},
      ],
      playing: false,
      time: 0,
      updatedAt: now,
    });

    playbackStates.set(roomId, {
      time: 0,
      isPlaying: false,
      videoId: null,
      updatedAt: now,
    });


    socket.join(roomId);
    socket.emit(ROOM_CREATED, {
      roomId,
      host: {id: user._id.toString(), username: user.username.trim()},
      members: [{id: user._id.toString(), username: user.username.trim()}],
    });
  });

  socket.on(ROOM_JOIN_REQUEST, async (data: {roomId: string}) => {
    try {
      if (!data?.roomId) return;
      const {roomId} = data;
       const r = room.get(roomId);
      if (!r) {
        socket.emit(ERROR, {message: "room not found"});
        return;
      }

      if (r.members.includes(user._id.toString())) {
        socket.emit(ERROR, {message: "you are already in this room"});
        return;
      }

      const requestExist = await requestModel.findOne({
        roomId,
        user: user._id,
        status: "pending",
      });

      if (requestExist) {
        socket.emit(ERROR, {message: "request already exists"});
        return;
      }

      const userRequest = await requestModel.create({
        roomId,
        user: user._id,
        status: "pending",
      });

      const populatedRequest = await userRequest.populate<{
        user: {_id: string; username: string};
      }>("user", "_id username");

      io.to("user:" + r.hostId.toString()).emit(ROOM_JOIN_RECEIVED, {
        userRequest: {
          id: populatedRequest.id,
          roomId: populatedRequest.roomId,
          user: {
            id: populatedRequest.user._id.toString(),
            username: populatedRequest.user.username,
          },
          status: populatedRequest.status,
          createdAt: populatedRequest.createdAt.toISOString(),
          updatedAt: populatedRequest.updatedAt.toISOString(),
        },
      });
    } catch (error) {
      console.error("room:join-request failed", error);
      socket.emit(ERROR, {message: "something went wrong"});
    }
  });

  socket.on(
    ROOM_JOIN_ACCEPT,
    async (data: {roomId: string; requestId: string}) => {
      try {
        const {roomId, requestId} = data;

        if (!roomId || !requestId) {
          socket.emit(ERROR, {message: "roomId or requestId missing"});
          return;
        }
 
        const r = room.get(roomId);
        if (!r || r.hostId !== user._id.toString()) {
          socket.emit(ERROR, {message: "only the host can accept"});
          return;
        }

         const request = await requestModel.findById(requestId).populate<{
          user: {_id: string; email: string; username: string};
        }>("user", "_id username email");

        if (!request || request.roomId !== roomId) {
          socket.emit(ERROR, {message: "join request not found"});
          return;
        }
        
        if (request.status !== "pending") {
          socket.emit(ERROR, {message: "join request is no longer pending"});
          return;
        }

        const requesterName = request.user.username;
        const requesterId = request.user._id.toString();

        await requestModel.findByIdAndUpdate(requestId, {status: "accepted"});

        if (!r.members.includes(requesterId)) {
          r.members.push(requesterId);
        }
        if (!r.memberDetails.some((m) => m.id === requesterId)) {
          r.memberDetails.push({id: requesterId, username: requesterName});
        }

        io.in("user:" + requesterId).socketsJoin(roomId);
        const pbState = playbackStates.get(roomId);

        io.to("user:" + requesterId).emit(ROOM_JOIN_ACCEPTED, {
          roomId,
          host: {id: r.hostId, username: r.hostUsername},
          members: r.memberDetails,
          message: "Playback state",
          pbState: pbState ?? null,
        });

        io.to(roomId)
          .except("user:" + requesterId)
          .emit(ROOM_JOIN_ACCEPTED, {
            message: `${requesterName} is joined`,
            member: {id: requesterId, username: requesterName},
          });
      } catch (error) {
        console.error("room:join-accept failed", error);
        socket.emit(ERROR, {message: "something went wrong"});
      }
    },
  );

  socket.on(
    ROOM_JOIN_REJECTE,
    async (data: {roomId: string; requestId: string}) => {
      try {
        const {roomId, requestId} = data ?? {};

        if (!roomId || !requestId) {
          socket.emit(ERROR, {message: "roomId or requestId missing"});
          return;
        }
        const r = room.get(roomId);
        if (!r || r.hostId.toString() !== user._id.toString()) {
          socket.emit(ERROR, {message: "only the host can accept or reject"});
          return;
        }

        const request = await requestModel.findById(requestId).populate<{
          user: {email: string; username: string; _id: string};
        }>("user", "username _id email");

        if (!request || request.roomId !== roomId) {
          socket.emit(ERROR, {message: "join request not found"});
          return;
        }
        if (request.status !== "pending") {
          socket.emit(ERROR, {message: "join request is no longer pending"});
          return;
        }

        const requesterId = request.user._id.toString();
        const requesterName = request.user.username;

        await requestModel.findByIdAndUpdate(requestId, {status: "rejected"});

        io.to("user:" + requesterId).emit(ROOM_JOIN_REJECTED, {
          message: `${requesterName} is rejected by host`,
        });
      } catch (error) {
        console.error("room:join-rejected failed", error);
        socket.emit(ERROR, {message: "something went wrong"});
      }
    },
  );

  socket.on(ROOM_LEAVE, async (data: {roomId: string}) => {
    try {
      const {roomId} = data ?? {};
      const userId: string = user._id.toString();
      if (!roomId) {
        socket.emit(ERROR, {message: "roomId missing"});
        return;
      }

      const r = room.get(roomId);
      if (!r) {
        socket.emit(ERROR, {message: "room not found"});
        return;
      }

      if (!r.members.includes(userId)) {
        socket.emit(ERROR, {message: "you are not in this room"});
        return;
      }

      await removeMemberOrCloseRoom({
        io,
        roomId,
        userId,
        username: user.username,
        reason: "left",
      });
    } catch (error) {
      console.error("ROOM_LEAVE failed", error);
      socket.emit(ERROR, {message: "something went wrong"});
    }
  });
}
