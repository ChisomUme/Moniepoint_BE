import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID!;
const authToken = process.env.TWILIO_AUTH_TOKEN!;
const client = twilio(accountSid, authToken);

export async function sendSms(phoneNumber: string, otp: string) {
  try {
    const message = await client.messages.create({
      body: `Your Moniepoint phone number OTP is ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER, // set in .env
      to: phoneNumber,
    });

    console.log("✅ SMS sent with SID:", message.sid);
  } catch (error) {
    console.error("❌ Error sending SMS:", error);
  }
}
``