import {useEffect, useRef} from "react";

export function DragWatcher({
  dragging,
  value,
  onEnd,
}: {
  dragging: boolean;
  value: number;
  onEnd: (time: number) => void;
}) {
  const wasDragging = useRef(false);

  useEffect(() => {
    if (wasDragging.current && !dragging) onEnd(value);
    wasDragging.current = dragging;
  }, [dragging, value, onEnd]);

  return null;
}
