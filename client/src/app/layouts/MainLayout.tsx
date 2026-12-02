import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useAppSelector } from "../store/hooks/storeHookes";
import Button from "../../shared/ui/components/Button";
import Header from "../components/Header";

const MainLayout = () => {

  return (
    <main className="flex min-h-screen w-full bg-(--bg) text-(--foreground)">
      <Navbar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col justify-between px-4 py-8">
    <Header />
        <Outlet />
        <Footer />
      </div>
    </main>
  );
};

export default MainLayout;
