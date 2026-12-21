import express from "express";
import {
  getMe,
  login,
  logout,
  refreshToken,
  register,
  verifyEmail
} from "../../controllers/auth/auth.controller.js";
import { authenticated } from "../../middleware/auth.middleware.js";
import {
  loginValidator,
  registerValidator,
} from "../../validator/auth/auth.validator.js";

const router = express.Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.post("/logout", authenticated, logout);
router.post("/refresh-token", refreshToken);
router.post('/verify-email',(verifyEmail))

router.get("/me", authenticated, getMe);

export default router;
