import clsx from "clsx";
import { memo, type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

const variants = {
  icon: "rounded-full p-2 text-(--muted) transition hover:bg-white/5 hover:text-(--foreground)",
  avatar:
    "flex size-10 items-center justify-center rounded-full border border-(--border) bg-(--bg) text-sm font-semibold text-(--foreground) transition hover:border-(--primary) hover:text-(--primary)",
  primary:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-(--primary) px-4 py-2 text-sm font-semibold text-white transition hover:bg-(--primary-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg) disabled:cursor-not-allowed disabled:opacity-50",

  secondary:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-(--border) bg-(--bg) px-4 py-2 text-sm font-semibold text-(--foreground) transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) disabled:cursor-not-allowed disabled:opacity-50",

  outline:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-(--primary) px-4 py-2 text-sm font-semibold text-(--primary) transition hover:bg-(--primary) hover:text-white disabled:cursor-not-allowed disabled:opacity-50",

  ghost:
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-(--muted) transition hover:bg-white/5 hover:text-(--foreground) disabled:cursor-not-allowed disabled:opacity-50",

  danger:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50",

  success:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 disabled:cursor-not-allowed disabled:opacity-50",

  link:
    "inline-flex items-center gap-1 text-sm font-medium text-(--primary) underline-offset-4 transition hover:underline disabled:opacity-50",

  chip:
    "inline-flex items-center rounded-full border border-(--border) px-4 py-1.5 text-sm text-(--foreground) transition hover:border-(--primary) hover:text-(--primary)",
};
const Button = ({
  variant = "primary",
  className,
  type = "button",
  onClick,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={clsx(variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default memo(Button);
