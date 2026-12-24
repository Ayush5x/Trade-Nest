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

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

function startSession(res, user) {
  const token = jwt.sign({}, env.jwtSecret, {
    subject: user.id,
    expiresIn: env.sessionSeconds,
  });
  res.cookie("token", token, { ...cookieOptions, maxAge: env.sessionSeconds * 1000 });
}

export async function signup(req, res) {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name is required" });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: "A valid email is required" });
  }
  // bcrypt only uses the first 72 bytes of a password
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters and at most 72 bytes" });
  }

  let user;
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    user = await User.create({ name, email, passwordHash });
  } catch (err) {
    // 11000 = the unique index on email rejected a duplicate
    if (err.code === 11000) {
      return res.status(409).json({ message: "This email is already registered" });
    }
    throw err;
  }

  startSession(res, user);
  res.status(201).json({ user: publicUser(user) });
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

  startSession(res, user);
  res.json({ user: publicUser(user) });
}

export function logout(req, res) {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out" });
}

export function whoami(req, res) {
  res.json({ user: publicUser(req.user) });
}
