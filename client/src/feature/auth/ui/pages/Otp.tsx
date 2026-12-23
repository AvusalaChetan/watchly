import Button from "../../../../shared/ui/components/Button";
import Input from "../../../../shared/ui/components/Input";
import {useLocation} from "react-router";
import {useOtp} from "../../hooks/useOtp";

const Otp = () => {
  const {setOtp, sendOtp} = useOtp();
  const {state} = useLocation();
  const userEmail = state?.email ?? "";

   return (
    <div className="border p-4 flex flex-col gap-4">
      <Input
        type="number"
        label="OTP"
        placeholder="enter 4 digit otp"
        onChange={(e) => {
          setOtp(Number(e.target.value));
        }}
      ></Input>

      <Button onClick={() => sendOtp(userEmail)}>submit</Button>
    </div>
  );
};

export default Otp;
