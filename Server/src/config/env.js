import "dotenv/config";

for (const key of ["MONGO_URI", "JWT_SECRET"]) {
  if (!process.env[key]) {
    console.error(`Missing ${key} in .env (see .env.example)`);
    process.exit(1);
  }
}

const days = Number(process.env.JWT_EXPIRES_DAYS || 7);
if (!Number.isFinite(days) || days <= 0) {
  console.error("JWT_EXPIRES_DAYS must be a positive number");
  process.exit(1);
}

export const env = {
  port: process.env.PORT || 5000,
  isProduction: process.env.NODE_ENV === "production",
  mongoUri: process.env.MONGO_URI,
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET,
  razorpayKeyId: process.env.RAZORPAY_KEY_ID,
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET,
  sessionSeconds: Math.floor(days * 24 * 60 * 60),
};
