import express from "express";
import {
  getMe,
  login,
  logout,
  refreshToken,
  register,
  resendOtp,
  verifyEmail,
} from "../../controllers/auth/auth.controller.js";
import {authenticated} from "../../middleware/auth.middleware.js";
import {
  loginValidator,
  registerValidator,
  resendOptValidator,
  verifyEmailValidator,
} from "../../validator/auth/auth.validator.js";
import {rateLimit} from "express-rate-limit";

const router = express.Router();

const optLimit = rateLimit({
  windowMs: 30 * 1000,
  limit: 5,
  keyGenerator: (req) => String(req.body.email).trim().toLowerCase(),
  message: {message: "too many request try after 30 sec"},
});

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.post("/logout", authenticated, logout);
router.post("/refresh-token", refreshToken);
router.post("/verify-email", optLimit,verifyEmailValidator, verifyEmail);
router.post("/resend-otp",optLimit, resendOptValidator, resendOtp);

router.get("/me", authenticated, getMe);

export default router;
