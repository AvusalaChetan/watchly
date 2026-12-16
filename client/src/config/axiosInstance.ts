import axios from "axios";
import {store} from "../app/store/store";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalReq = error.config;

    if (
      error.response?.status === 401 &&
      originalReq &&
      !originalReq._retry &&
      !originalReq.url?.includes("/auth/refresh-token")
    ) {
      originalReq._retry = true;
      try {
        const refreshResponse = await api.post("/auth/refresh-token");
        const refreshed = refreshResponse.data?.data;
        if (refreshed?.accessToken) {
          store.dispatch({
            type: "auth/setCredentials",
            payload: {...refreshed, isLoading: false},
          });
          originalReq.headers.Authorization = `Bearer ${refreshed.accessToken}`;
        }
        return api(originalReq);
      } catch (error) {
        window.location.href = "/auth/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
