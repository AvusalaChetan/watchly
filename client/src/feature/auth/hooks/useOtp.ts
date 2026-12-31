import {useState} from "react";
import {resendOTPApi, sendOtpToServer} from "../api/otp";
import {toast} from "react-toastify";
import axios from "axios";
import {setCredentials} from "../state/auth/authSlice";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";

export const useOtp = () => {
  const [otp, setOtp] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const sendOtp = async (email: string) => {
    if (!otp) {
      toast.error("otp is required");
      return;
    }
    if (!email) {
      toast.error("no email is provided");
      return;
    }

    try {
      const res = await sendOtpToServer(email, otp);
      if (!res?.success) {
        toast.error(res?.message ?? "Could not verify OTP");
        return;
      }
      const credentials = res.data;
      if (!credentials?.user || !credentials?.accessToken) {
        throw new Error("OTP response is missing user or access token");
      }
      dispatch(setCredentials({...credentials, isLoading: false}));
      toast.success(res.message ?? "Registration successful");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Could not verify OTP");
      } else {
        toast.error((error as Error).message);
      }
    }
  };

const resendOTP = async (email: string): Promise<boolean> => {

  if (!email) {
    console.log(email)
    toast.error("No email is provided");
    return false;
  }

  try {
    const res = await resendOTPApi(email);
    if (!res?.success) {
      toast.error(res?.message ?? "Could not resend OTP");
      return false;
    }

    toast.success(res.message ?? "OTP resent");
    return true;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message ?? "Could not resend OTP");
    } else {
      toast.error((error as Error).message);
    }
    return false;
  }
};
  return {sendOtp, otp, setOtp, resendOTP};
};
