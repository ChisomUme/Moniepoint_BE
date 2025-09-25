import mongoose from "mongoose";
import { Auth } from "../interface";

const AuthSchema = new mongoose.Schema<Auth>(
  {
    phoneNumber: String,
    otp: String,
    otpExpires: { type: Number },
    email: String,
    emailOtp: String,
    emailOtpExpires: Date,
    passcode: String
  },
  { timestamps: true }
);

const AuthModel = mongoose.model("Auth", AuthSchema);

export default AuthModel;
