import {api} from "../../../config/axiosInstance";

export const sendOtpToServer = async (email: string, otp: string) => {
  const res = await api.post("/auth/verify-email", {email, otp});
  return res.data;
};

export const resendOTPApi = async (email: string) => {
  const res = await api.post("/auth/resend-otp", {email});
  return res.data;
};
