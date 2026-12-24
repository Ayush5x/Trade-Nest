// Usage: npm run make-admin -- email@example.com
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Usage: npm run make-admin -- email@example.com");
  process.exit(1);
}

try {
  await mongoose.connect(env.mongoUri);
  const result = await User.updateOne({ email }, { $set: { role: "admin" } });
  if (result.matchedCount) console.log(`${email} is now an admin`);
  else {
    console.error("No user with this email. Sign up first.");
    process.exitCode = 1;
  }
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
