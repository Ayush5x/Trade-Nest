import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

const cookieOptions = {
  httpOnly: true,
  secure: env.isProduction,
  sameSite: "lax",
  path: "/",
};

// Compared when the email is unknown, so both failures take similar time
const DUMMY_HASH = bcrypt.hashSync("dummy-password", 12);

const publicUser = (user) => ({ id: user.id, name: user.name, email: user.email });

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  // The string check also blocks NoSQL injection such as { "email": { "$ne": null } }
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  const passwordOk = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !passwordOk) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({}, env.jwtSecret, {
    subject: user.id,
    expiresIn: env.sessionSeconds,
  });
  res.cookie("token", token, { ...cookieOptions, maxAge: env.sessionSeconds * 1000 });
  res.json({ user: publicUser(user) });
}

export function logout(req, res) {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out" });
}

export function whoami(req, res) {
  res.json({ user: publicUser(req.user) });
}
