import Button from "../../../../shared/ui/components/Button";

type PropType = {
  username: string;
  requesterId: string;
  handleAccept: (requestId: string) => void;
  handleReject: (requestId: string) => void;
};

const ReqBar = ({
  username,
  requesterId,
  handleAccept,
  handleReject,
}: PropType) => {
  return (
    <div className="rounded-lg border-(--muted) flex items-center justify-between border px-4 py-2 w-full mx-auto">
      <p>{username}</p>
      <div className="flex gap-4">
        <Button
          className="bg-(--success) hover:bg-(--success-hover)"
          onClick={() => handleAccept(requesterId)}
        >
          Accept
        </Button>
        <Button onClick={() => handleReject(requesterId)}>Reject</Button>
      </div>
    </div>
  );
};

export default ReqBar;
