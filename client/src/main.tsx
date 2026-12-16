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
          position="top-center"
          autoClose={2500}
          hideProgressBar
          closeButton={false}
          closeOnClick
          pauseOnHover
          draggable={false}
          limit={1}
          theme="dark"
          icon={false}
          className="toast-strip"
          toastClassName="my-toast"
        />
      </Player>
    </Provider>
  </QueryClientProvider>,
);
