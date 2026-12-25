import type { Types } from "mongoose";

export interface OtpTypes {
  email: string;
  otpHash: string;
  user: Types.ObjectId;
  attempts: number;
  expiresAt: Date;
}
