import {LuCopyright} from "react-icons/lu";
import {Outlet} from "react-router";
import Navbar from "../components/Navbar";

const AdminLayout = () => {
  
  return (
    <div className="flex min-h-screen w-full bg-(--bg) text-(--foreground)">
      <Navbar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <main className="flex-1">
          <Outlet />
        </main>

        <footer className="flex items-center justify-center gap-2 border-t border-(--border) py-4 text-center text-sm text-(--muted)">
          <LuCopyright /> {new Date().getFullYear()} Watchly
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
