import {Outlet} from "react-router";
import Logo from "../../shared/ui/Logo";
import Footer from "../components/Footer";

const AuthLayout = () => {
  const bgUrl =
    "https://imgs.search.brave.com/bnX8yHOck_Vh4zkZDDWlM5hvI-CD0M0rEjmQNhjo8CA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuYWxwaGFjb2Rl/cnMuY29tLzYzNC90/aHVtYmJpZy02MzQ4/MTAud2VicA";

  return (
    <main
      className="flex-1  bg-cover bg-center flex min-h-screen flex-col bg-(--bg) text-(--foreground)"
      style={{
        backgroundImage: `linear-gradient(rgba(7, 7, 10, 0.35), rgba(7, 7, 10, 0.55)), url("${bgUrl}")`,
      }}
    >
      <header className="border-b border-white/10 bg-black/30 p-4 backdrop-blur-lg">
        <div className="mx-auto w-[80%] flex items-center justify-center">
          <Logo labelClassName={"text-4xl"} />
        </div>
      </header>
      <div className="flex flex-1 flex-col bg-cover bg-center text-(--foreground)">
        <div className="flex flex-1 items-center justify-center py-8">
          <Outlet />
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default AuthLayout;
