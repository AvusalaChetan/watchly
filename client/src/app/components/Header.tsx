import {LuSearch} from "react-icons/lu";
import {useSearch} from "../hooks/searchHook";
import {useAppSelector} from "../store/hooks/storeHookes";
import SearchList from "../../feature/videos/ui/components/SearchList";
import Button from "../../shared/ui/components/Button";

type PropType = {
  onOpenChat:()=>void
}

const Header = ({onOpenChat}:PropType) => {
  const {user} = useAppSelector((s) => s.auth);

  const {data, isLoading, searchVal, setSearchVal} = useSearch();
  console.log(data?.result);
  return (
    <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
      <p className="truncate text-base font-medium capitalize">
        Hello, {user?.name ?? "Guest"}
      </p>

      <div className="relative w-full max-w-md flex gap-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 focus-within:border-white/30">
          <LuSearch className="shrink-0 text-lg opacity-70" />
          <input
            type="search"
            name="search"
            placeholder="Search your favourite video"
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
            onChange={(e) => setSearchVal(e.target.value)}
            value={searchVal}
          />
        </div>

        <Button className="capitalize" onClick={onOpenChat}>watch together</Button>
        <Button className="bg-green-500 capitalize"> Join </Button>

        {searchVal && searchVal.trim() && (
          <div className="absolute left-0 right-0 top-full z-50 mt-2 h-fit  rounded-xl border border-white/10 bg-neutral-900 p-2 shadow-lg">
            {isLoading ? (
              <p className="p-2 text-sm opacity-70">Loading...</p>
            ) : (
              <SearchList
                result={data?.result}
                setSearchInput={setSearchVal}
                error={null}
                isLoading={false}
              />
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
