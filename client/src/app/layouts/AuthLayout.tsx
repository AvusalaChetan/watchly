import { Outlet } from "react-router";
import Logo from "../../shared/ui/Logo";
import Footer from "../components/Footer";

const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-(--bg) text-(--foreground)">
     <div className="border-b p-4 w-[80%] mx-auto">
      <Logo/>
     </div>
      <div className="bg-(--bg) text-(--foreground)">
        <Outlet />
      </div>
      <Footer />
    </main>
  );
};

export default AuthLayout;
