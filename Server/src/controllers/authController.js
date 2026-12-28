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

  startSession(res, user);
}

function startSession(res, user) {
  const token = jwt.sign({}, env.jwtSecret, { subject: user.id, expiresIn: env.sessionSeconds });
  res.cookie("token", token, { ...cookieOptions, maxAge: env.sessionSeconds * 1000 });
  res.json({ user: publicUser(user) });
}

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every((v) => typeof v === "string" && v.trim()))
    return res.status(400).json({ message: "Name, email and password are required" });
  if (!/^\S+@\S+\.\S+$/.test(email.trim()))
    return res.status(400).json({ message: "Enter a valid email" });
  if (password.length < 8 || Buffer.byteLength(password) > 72)
    return res.status(400).json({ message: "Password must be 8 to 72 characters" });
  try {
    // role is never read from the request
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
    startSession(res, user);
  } catch (err) {
    if (err.code !== 11000) throw err;
    res.status(409).json({ message: "This email is already registered" });
  }
}

export function logout(req, res) {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out" });
}

export function whoami(req, res) {
  res.json({ user: publicUser(req.user) });
}
