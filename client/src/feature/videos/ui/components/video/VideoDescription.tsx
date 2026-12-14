import { useState } from "react";

export const VideoDescription = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-xl border border-(--border) bg-(--surface) p-4">
      <h2 className="mb-1 text-sm font-semibold">Description</h2>
      <p className={`text-sm leading-6 text-(--muted) ${expanded ? "" : "line-clamp-3"}`}>
        {text}
      </p>
      {text.length > 150 && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-2 cursor-pointer text-sm font-medium text-(--primary) hover:underline"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </section>
  );
};