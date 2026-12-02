import { LuSearch } from "react-icons/lu";
import { useAppSelector } from "../store/hooks/storeHookes";
const Header = () => {
  const { user } = useAppSelector((s) => s.auth);
return (
  <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
    <p className="truncate text-base font-medium capitalize">
      Hello, {user?.name ?? "Guest"}
    </p>
   <div className="flex items-center justify-center">
    <input type="search" name='search' placeholder="search your favourate video" className="border " />
     <button
      type="button"
      aria-label="Search"
      className="rounded-full p-2 text-xl transition hover:bg-white/10"
    >
      <LuSearch />
    </button>
   </div>
  </header>
);
};

export default Header;
