import { memo } from "react";
import Skeleton from "react-loading-skeleton";

const CircleLoading = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-(--border) border-t-(--primary)" />
    </div>
  );
};

export const PageLoader = () => {
  return <Skeleton baseColor="var(--surface)" highlightColor="var(--border)" />;
};

 
export const AuthSubmitLoader = () => (
  <span
    className="flex items-center justify-center gap-1"
    role="status"
    aria-label="Loading"
  >
    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
    <span className="size-1.5 animate-bounce rounded-full bg-current" />
  </span>
);

export default memo(CircleLoading);
