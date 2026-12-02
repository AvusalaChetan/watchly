import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen w-full bg-(--bg) text-(--foreground)">
      <Navbar />
      <main className="flex min-h-screen min-w-0 flex-1 flex-col justify-between px-4 py-8">
        <Header />
        <Outlet />
        <Footer />
      </main>
    </div>
  );
};

export default MainLayout;
