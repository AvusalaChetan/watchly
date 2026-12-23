import { api } from "../../../config/axiosInstance";

export const sendOtpToServer = async (email: string, otp: number) => {
  const res = await api.post("/auth/verify-email", {email, otp});
  return res.data;
};
