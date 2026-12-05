import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../../feature/auth/state/auth/authSlice";
import roomIdRedcer from '../../feature/watch-together/state/socketSlice'

export const store = configureStore({
  reducer: {
    auth:authReducer,
    room: roomIdRedcer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
