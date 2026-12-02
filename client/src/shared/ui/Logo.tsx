import { memo } from "react";
import { Link } from "react-router";

type LogoProps = {
  labelClassName?: string;
};

const Logo = ({ labelClassName }: LogoProps) => {
  return (
    <Link
      to="/home"
      aria-label="Watchly home"
      className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)"
    >
      <span className="flex size-10 shrink-0 items-center justify-center">
        <img
          src="/imgs/logo.png"
          alt=""
          width={36}
          height={36}
          className="size-9 rounded-full object-contain transition-transform duration-200 group-hover:scale-110"
        />
      </span>
      <span
        className={`whitespace-nowrap text-xl font-bold tracking-wide transition-all duration-200 ${labelClassName ?? ""}`}
      >
        <span className="text-(--primary)">Wat</span>chly
      </span>
    </Link>
  );
};

export default memo(Logo);
