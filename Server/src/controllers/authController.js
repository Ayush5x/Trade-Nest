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

const publicUser = (user) => ({ id: user.id, name: user.name, email: user.email, role: user.role });

export async function signup(req, res) {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return res.status(400).json({ message: "A valid name is required" });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: "A valid email is required" });
  }
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: "Password must be at least 8 characters and at most 72 bytes" });
  }

  try {
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: await bcrypt.hash(password, 12),
      role: "student",
    });
    res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "An account with this email already exists" });
    throw err;
  }
}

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
