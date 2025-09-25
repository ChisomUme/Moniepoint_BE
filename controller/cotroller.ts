import AuthModel from "../model/model";
import bcrypt from "bcryptjs";
import { sendSms } from "../utils/twilio";

// stepOne.ts
export const stepOne = async (req: any, res: any) => {
  try {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ message: "Phone number is required" });
    }

    // generate a random 6-digit otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // save or update the record in DB
    let user = await AuthModel.findOne({ phoneNumber });
    if (user) {
      user.otp = otp;
      otpExpires: new Date(Date.now() + 5 * 60 * 1000);
      // 5 minutes expiry
    } else {
      user = new AuthModel({
        phoneNumber,
        otp,
        otpExpires: new Date(Date.now() + 5 * 60 * 1000),
      });
    }
    await user.save();

    // here you would send the OTP via SMS using Twilio or similar
    console.log(`OTP for ${phoneNumber}: ${otp}`);

    return res.status(200).json({ message: "✅ OTP sent successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// stepTwo.ts
export const stepTwo = async (req: any, res: any) => {
  try {
    const { phoneNumber, otp } = req.body;

    if (!phoneNumber || !otp) {
      return res
        .status(400)
        .json({ message: "Phone number and OTP are required" });
    }

    const user = await AuthModel.findOne({ phoneNumber, otp });

    if (!user) {
      return res.status(400).json({ message: "❌ Invalid OTP" });
    }

    // check expiry
    if (user.otpExpires && user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "❌ OTP has expired" });
    }

    // OTP matches → clear it so it can’t be reused
    // user.otp = undefined;
    // user.otpExpires = undefined;
    await user.save();

    return res.status(200).json({
      message: "✅ You have been successfully verified",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const stepThree = async (req: any, res: any) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await AuthModel.findOne().sort({ createdAt: -1 });

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found, please restart signup" });
    }

    // ✅ just save the email
    user.email = email;
    await user.save();

    return res.status(200).json({ message: "✅ Email saved successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const stepFour = async (req: any, res: any) => {
  try {
    const { passcode } = req.body;
    const email = req.headers["x-user-email"] as string; // ✅ email passed from frontend headers

    // validate
    if (!passcode || !/^\d{6}$/.test(passcode)) {
      return res.status(400).json({ message: "Passcode must be 6 digits" });
    }

    if (!email) {
      return res
        .status(400)
        .json({ message: "Email not found, please restart signup" });
    }

    // find user by email
    const user = await AuthModel.findOne({ email }).sort({ createdAt: -1 });

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found, please restart signup" });
    }

    // hash passcode
    const salt = await bcrypt.genSalt(10);
    const hashedPasscode = await bcrypt.hash(passcode, salt);

    // save to user
    user.passcode = hashedPasscode;
    await user.save();

    return res
      .status(200)
      .json({ message: "✅ Passcode saved successfully", userId: user._id });
  } catch (error: any) {
    console.error("StepFour error:", error);
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};
