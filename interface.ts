export interface Auth {
  phoneNumber: string;
  otp?: string | null;
  otpExpires?: number;
  email: String;
  emailOtp: String;
  emailOtpExpires: Date;
   passcode: String,
}
