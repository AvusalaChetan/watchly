import {useState} from "react";
import {useNavigate} from "react-router";
import {toast} from "react-toastify";
import {useAppDispatch} from "../../../app/store/hooks/storeHookes";
import {api} from "../../../config/axiosInstance";
import {showAppError, toastSuccess} from "../../../shared/utils/helpers/toast";
import {logout as authLogout, setCredentials} from "../state/auth/authSlice";
import type {LoginData, RegisterData} from "../types/formTypes";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const register = async (data: RegisterData) => {
    try {
      const res = await api.post("/auth/register", data);
      toast.success(res?.data?.message);
      const resData = res?.data?.data;
      console.log("resData", resData.user.email);
      if (!resData.user) {
        console.log("no user exist");
        return;
      }
      navigate("/auth/otp", {
        state: {
          email: resData.user.email,
        },
      });
    } catch (error) {
      showAppError(error);
    }
  };

  const login = async (data: LoginData) => {
    try {
      const res = await api.post("/auth/login", data);
      dispatch(setCredentials({...res.data?.data, isLoading: false}));
      toast.success(res?.data?.message);
      navigate("/home");
    } catch (error) {
      showAppError(error);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      dispatch(authLogout());
      navigate("/admin/login");
      toastSuccess('logout successfully!')
    } catch (error) {
      showAppError(error);
    }
  };

  return {
    showPassword,
    setShowPassword,
    register,
    login,
    logout,
  };
};
