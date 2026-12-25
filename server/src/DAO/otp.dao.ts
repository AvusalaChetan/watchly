import otpModel from "../models/otp.model.js";
import type {OtpTypes} from "../types/otp.types.js";

export const deleteOtpByEmail = async (email: string) => {
  return await otpModel.deleteMany({email});
};

export const findOneOtpByEmail = async (
  email: string,
): Promise<OtpTypes | null> => {
  return await otpModel.findOne({email});
};

export const resetOtpAttempts = async (email: string, otpHash: string) => {
  return await otpModel.findOneAndUpdate(
    {email},
    {
      otpHash,
      attempts: 0,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    },
    {upsert: true},
  );
};
