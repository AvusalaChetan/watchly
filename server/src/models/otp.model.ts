import mongoose, {type Types} from "mongoose";

interface OtpTypes {
  email: string;
  otpHash: string;
  user: Types.ObjectId;
}

const otpSchema = new mongoose.Schema<OtpTypes>({
  email: {
    type: String,
    required: true,
   },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
   },
  otpHash: {
    type: String,
    required: [true, "OTP hash is required"],
  },
});

const otpModel = mongoose.model("otp", otpSchema);
export default otpModel;
