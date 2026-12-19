import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="border-t px-6 py-2 border-b
     border-white/10 bg-black/30 p-4 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link
          to="/home"
          aria-label="Watchly home"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)"
        >
          <img
            src="/imgs/logo.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-contain transition-transform duration-200 group-hover:scale-110"
          />
          <span className="text-xl font-bold tracking-wide">
            <span className="text-(--primary)">Wat</span>chly
          </span>
        </Link>

        <p className="text-sm text-white/50">
          © {new Date().getFullYear()} Watchly. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;