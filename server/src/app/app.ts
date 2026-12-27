import cookieParser from "cookie-parser";
import type {
  ErrorRequestHandler
} from "express";
import express from "express";
import morgan from "morgan";

import authRoutes from "../routes/auth/auth.routes.js";
import videoRoutes from "../routes/videos/videos.router.js";
import { AppError } from "../utils/response.utils.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(morgan("dev"));

app.get(["/", "/health"], (req, res) => {
  res.status(200).json({message: "Server is working"});
});

app.use("/api/auth", authRoutes);
app.use("/api/videos", videoRoutes);

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const isApp = err instanceof AppError;
  if (!isApp) console.error(err);

  res.status(isApp ? err.statusCode : 500).json({
    success: false,
    message: isApp ? err.message : "Something went wrong",
    ...(isApp && err.errors && {errors: err.errors}),
  });
};

app.use(errorHandler);

export default app;
