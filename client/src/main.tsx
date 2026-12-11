import {createRoot} from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import {store} from "./app/store/store.ts";
import {Provider} from "react-redux";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import 'react-loading-skeleton/dist/skeleton.css'
import '@videojs/react/video/skin.css'; 


export const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <App />
      <ToastContainer />
    </Provider>
  </QueryClientProvider>,  
);
