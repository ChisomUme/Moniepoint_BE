import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false, // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
console.log("Email Host:", process.env.EMAIL_HOST);
console.log("Email Port:", process.env.EMAIL_PORT);

// verify the transporter (optional, but useful for debugging)
transporter.verify(function (error: Error | null, success: boolean) {
  if (error) {
    console.error("❌Nodemailer connection failed:", error);
  } else {
    console.log("✅Nodemailer is ready to send messages:", success);
  }
});

export const sendEmail = async (
  to: string,
  subject: string,
  html: string
): Promise<void> => {
  await transporter.sendMail({
    from: `"My App" <${process.env.EMAIL_USER}>`, // sender address
    to,
    subject,
    html,
  });
};
