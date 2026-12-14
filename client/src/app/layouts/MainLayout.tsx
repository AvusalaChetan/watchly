import {useEffect, useState} from "react";
import {Outlet, useLocation, useNavigate} from "react-router";
import WatchTogetherPanel from "../../feature/watch-together/ui/components/main/WatchTogetherPanel";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import {useVideoAction} from "../../feature/watch-together";
import {useAppSelector} from "../store/hooks/storeHookes";
import {toast} from "react-toastify";

const MainLayout = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMounted, setIsChatMounted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const {playbackStates} = useVideoAction();
  const {user} = useAppSelector((s) => s.auth);
  const {host} = useAppSelector((s) => s.room);

  const openChat = () => {
    setIsChatMounted(true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setIsChatOpen(true)),
    );
  };

  const closeChat = () => setIsChatOpen(false);

  useEffect(() => {
    const videoId = playbackStates?.videoId;
    if (!videoId || location.pathname === `/video/watch/${videoId}`) {
      return;
    }
    if (user?.id !== host?.id) {
      toast.info("only host can change page");
      navigate(`/video/watch/${videoId}`);
    }
  }, [
    playbackStates?.videoId,
    location.pathname,
    navigate,
    host?.id,
    user?.id,
  ]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-(--bg) text-(--foreground)">
      <Navbar />

      <div className="flex h-full min-w-0 flex-1 flex-col px-4 py-6">
        <Header onOpenChat={openChat} />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col lg:flex-row">
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto py-4">
            <Outlet />
          </div>

          {isChatMounted && (
            <aside
              inert={!isChatOpen}
              className={`shrink-0 overflow-hidden transition-[width,height,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                isChatOpen
                  ? "h-96 w-full opacity-100 lg:h-full lg:w-92"
                  : "pointer-events-none h-0 w-full opacity-0 lg:h-full lg:w-0"
              }`}
              onTransitionEnd={(e) => {
                if (e.target !== e.currentTarget) return;
                if (
                  !isChatOpen &&
                  (e.propertyName === "width" || e.propertyName === "height")
                ) {
                  setIsChatMounted(false);
                }
              }}
            >
              <div className="h-full w-full lg:w-92 lg:pl-4">
                <WatchTogetherPanel
                  onClose={closeChat}
                  className="h-full overflow-hidden rounded-2xl"
                />
              </div>
            </aside>
          )}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
