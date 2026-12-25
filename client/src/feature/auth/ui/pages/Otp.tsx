import {useEffect, useState} from "react";
import {useLocation} from "react-router";
import Button from "../../../../shared/ui/components/Button";
import Input from "../../../../shared/ui/components/Input";
import {useOtp} from "../../hooks/useOtp";

const Otp = () => {
  const {setOtp, sendOtp, resendOTP} = useOtp();
  const {state} = useLocation();
  const userEmail = state?.email ?? "";
  console.log("userEmail=>", userEmail);
  const [timer, setTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (timer <= 0) return;

    const timeout = window.setTimeout(() => {
      setTimer((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [timer]);

  const handleResend = async () => {
    if (!userEmail || timer > 0 || isResending) return;

    setIsResending(true);
    try {
      if (await resendOTP(userEmail)) {
        setTimer(30);
      }
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="border p-4 flex flex-col gap-4">
      <Input
        type="number"
        label="OTP"
        placeholder="enter 4 digit otp"
        onChange={(e) => {
          setOtp(e.target.value);
        }}
      ></Input>

      <Button
        variant="ghost"
        disabled={!userEmail || timer > 0 || isResending}
        onClick={handleResend}
      >
        {isResending
          ? "Sending..."
          : timer > 0
            ? `Resend OTP in ${timer}s`
            : "Resend OTP"}
      </Button>

      <Button onClick={() => sendOtp(userEmail)}>submit</Button>
    </div>
  );
};

export default Otp;
