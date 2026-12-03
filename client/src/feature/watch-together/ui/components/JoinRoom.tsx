import {useState, type FormEvent} from "react";
import Button from "../../../../shared/ui/components/Button";

type JoinRoomProps = {
  onJoinRoom: (roomCode: string) => void;
};

const JoinRoom = ({onJoinRoom}: JoinRoomProps) => {
  
  const [roomCode, setRoomCode] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedRoomCode = roomCode.trim().toLowerCase();

    if (!/^[0-9a-f]{8}$/.test(normalizedRoomCode)) return;
    onJoinRoom(normalizedRoomCode);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-4 mt-3 flex gap-2 rounded-xl border border-(--border) bg-(--bg) p-2"
    >
      <label htmlFor="room-code" className="sr-only">
        Room code
      </label>
      <input
        id="room-code"
        type="text"
        autoComplete="off"
        maxLength={8}
        pattern="[A-Fa-f0-9]{8}"
        required
        className="min-w-0 flex-1 rounded-lg bg-transparent px-3 text-sm text-(--foreground) outline-none placeholder:text-(--muted)"
        placeholder="Enter 8-character room code"
        value={roomCode}
        onChange={(event) => setRoomCode(event.target.value)}
      />
      <Button
        type="submit"
        className="shrink-0 rounded-lg px-3 py-2"
        disabled={!/^[0-9a-f]{8}$/i.test(roomCode.trim())}
      >
        Join room
      </Button>
    </form>
  );
};

export default JoinRoom;
