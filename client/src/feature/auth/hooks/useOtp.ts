import {useState} from "react";
import {sendOtpToServer} from "../api/otp";
import {toast} from "react-toastify";
import axios from "axios";
import {setCredentials} from "../state/auth/authSlice";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";

export const useOtp = () => {
  const [otp, setOtp] = useState<number | null>(null);
  const dispatch = useAppDispatch();
  const sendOtp = async (email: string) => {
    if (!otp) {
      toast.error("otp is required");
      return;
    }
    if (!email) {
      alert("no email is provided");
      return;
    }

     try {
      const res = await sendOtpToServer(email, otp);
      dispatch(setCredentials({...res?.data, isLoading: false}));

      if (res.success) {
        toast.success("register successfully");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Could not verify OTP");
      } else {
        toast.error((error as Error).message);
      }
    }
  };
  return {sendOtp, otp, setOtp};
};
