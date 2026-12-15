import {createRoot} from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import {store} from "./app/store/store.ts";
import {Provider} from "react-redux";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import "react-loading-skeleton/dist/skeleton.css";
import "@videojs/react/video/skin.css";
import {Player} from "./feature/videos/player.ts";

export const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <Player>
        <App />
        <ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  closeOnClick={false}
  pauseOnHover
  draggable
  theme="dark"
  icon={false}
  toastClassName="my-toast"
  progressClassName="my-toast-bar"
/>
      </Player>
    </Provider>
  </QueryClientProvider>,
);
