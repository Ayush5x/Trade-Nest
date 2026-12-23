// Usage: npm run create-user -- "Name" email@example.com password
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

const [name, email, password] = process.argv.slice(2);

if (!name || !email || !password) {
  console.error('Usage: npm run create-user -- "Name" email@example.com password');
  process.exit(1);
}
// bcrypt only uses the first 72 bytes of a password
if (password.length < 8 || Buffer.byteLength(password) > 72) {
  console.error("Password must be at least 8 characters and at most 72 bytes");
  process.exit(1);
}

try {
  await mongoose.connect(env.mongoUri);
  await User.init(); // make sure the unique email index exists
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  console.log(`User created: ${user.email}`);
} catch (err) {
  console.error(err.code === 11000 ? "This email already exists" : err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
