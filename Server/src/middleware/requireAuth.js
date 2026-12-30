import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

export async function requireAuth(req, res, next) {
  let payload;
  try {
    payload = jwt.verify(req.cookies.token, env.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Not logged in" });
  }

  const user = await User.findById(payload.sub);
  if (!user || user.isActive === false) return res.status(401).json({ message: "Not logged in" });

  req.user = user;
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
}
