

import axios from "axios";
import {toast} from "react-toastify";

export const toastError = (message: string) => {
  toast.error(message ?? "something went wrong");
};

export const appError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const ErrorData = error?.response?.data as {
      message: string;
      success: boolean;
    };
    toastError(ErrorData?.message ?? "something went wrong");
  } else {
    toastError((error as Error).message ?? "something went wrong");
  }
};

export const toastSuccess = (message: string) => {
  toast.success(message ?? "success");
};

export const toastInfo = (message: string) => {
  toast.info(message ?? "info");
};