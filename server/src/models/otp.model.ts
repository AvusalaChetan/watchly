import mongoose from "mongoose";
import type {OtpTypes} from "../types/otp.types.js";

const otpSchema = new mongoose.Schema<OtpTypes>({
  email: {
    type: String,
    required: true,
    unique: false,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  otpHash: {
    type: String,
    required: [true, "OTP hash is required"],
  },
  attempts: {type: Number, default: 0},
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 10 * 60 * 1000),
  },
});

otpSchema.index({expiresAt: 1}, {expireAfterSeconds: 0});

const otpModel = mongoose.model("otp", otpSchema);
export default otpModel;
