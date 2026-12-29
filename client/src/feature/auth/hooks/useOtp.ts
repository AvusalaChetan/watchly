import { useState } from "react";
import { useAppDispatch } from "../../../app/store/hooks/storeHookes";
import {
  showAppError,
  toastError,
  toastSuccess,
} from "../../../shared/utils/helpers/toast";
import { resendOTPApi, sendOtpToServer } from "../api/otp";
import { setCredentials } from "../state/auth/authSlice";

export const useOtp = () => {
  const [otp, setOtp] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const sendOtp = async (email: string) => {
    if (!otp) {
      toastError("otp is required");
      return;
    }
    if (!email) {
      toastError("no email is provided");
      return;
    }
    try {
      const res = await sendOtpToServer(email, otp);

      if (!res?.success) {
        toastError("Failed to verify OTP");
        return;
      }
      const credentials = res.data;

      if (!credentials?.user || !credentials?.accessToken) {
        showAppError(new Error("OTP response is missing user or access token"));
      }
      dispatch(setCredentials({...credentials, isLoading: false}));
      toastSuccess("Registration successful");
    } catch (error) {
      showAppError((error as Error).message);
    }
  };

  const resendOTP = async (email: string): Promise<boolean> => {
    if (!email) {
      console.log(email);
      toastError("No email is provided");
      return false;
    }

    try {
      const res = await resendOTPApi(email);
      if (!res?.success) {
        toastError(res?.message ?? "Could not resend OTP");
        return false;
      }

      toastSuccess(res.message ?? "OTP resent");
      return true;
    } catch (error) {
      showAppError(error);
      return false;
    }
  };
  return {sendOtp, otp, setOtp, resendOTP};
};
