import type { IconType } from "react-icons";
import {
  LuClapperboard,
  LuHouse,
  LuLayoutDashboard,
  LuLogOut,
  LuSearch,
  LuUpload,
} from "react-icons/lu";
import { NavLink } from "react-router";
import { useAuth } from "../../feature/auth/index";
import Logo from "../../shared/ui/Logo";
import { useAppSelector } from "../store/hooks/storeHookes";

type NavItem = {
  name: string;
  to: string;
  icon: IconType;
  adminOnly?: boolean;
};

const navigation: NavItem[] = [
  { name: "home", to: "/home", icon: LuHouse },
  { name: "videos", to: "/videos", icon: LuClapperboard },
  { name: "Search", to: "/Search", icon: LuSearch },
  {
    name: "dashboard",
    to: "/admin/dashboard",
    icon: LuLayoutDashboard,
    adminOnly: true,
  },

  { name: "upload", to: "/admin/upload", icon: LuUpload, adminOnly: true },
];

const labelVisibility =
  "whitespace-nowrap opacity-0 -translate-x-1 pointer-events-none transition-all duration-200 group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 group-hover/sidebar:pointer-events-auto group-focus-within/sidebar:opacity-100 group-focus-within/sidebar:translate-x-0 group-focus-within/sidebar:pointer-events-auto";

const Navbar = () => {
  const { user } = useAppSelector((s) => s.auth);
  const { logout } = useAuth();

  return (
    <div className="w-16 shrink-0">
      <aside className="group/sidebar fixed inset-y-0 left-0 z-40 flex w-16 flex-col justify-between overflow-hidden border-r border-(--border) bg-(--surface)/95 px-3 py-5 backdrop-blur-md transition-[width,box-shadow,background-color] duration-300 ease-out hover:w-40 hover:bg-(--surface) hover:shadow-2xl hover:shadow-black/60 focus-within:w-40 focus-within:bg-(--surface)">
        <div className="w-full">
          <Logo labelClassName={labelVisibility} />
        </div>

        <nav aria-label="Primary navigation" className="flex w-full flex-col gap-2">
          <NavLinks navigation={navigation} role={user?.role} />
        </nav>

        <div className="w-full">
          <button
            type="button"
            onClick={logout}
            aria-label="Logout"
            title="Logout"
            className="flex w-full items-center gap-2.5 rounded-xl text-sm font-medium text-(--muted) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
          >
            <span className="flex size-10 shrink-0 items-center justify-center">
              <LuLogOut size={20} />
            </span>
            <span className={labelVisibility}>Logout</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

const NavLinks = ({
  navigation,
  role,
}: {
  navigation: NavItem[];
  role: "user" | "admin" | undefined;
}) => {
  return (
    <>
      {navigation
        .filter((item) => !item.adminOnly || role === "admin")
        .map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.to}
              aria-label={item.name}
              title={item.name}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl text-sm font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${
                  isActive
                    ? "bg-(--primary)/15 "
                    : "text-(--muted) hoverhov:bg-white/5 hover:text-(--foreground)"
                }`
              }
            >
              <span className="flex size-10 shrink-0 items-center justify-center">
                <Icon size={20} />
              </span>
              <span className={labelVisibility}>{item.name}</span>
            </NavLink>
          );
        })}
    </>
  );
};

export default Navbar;
