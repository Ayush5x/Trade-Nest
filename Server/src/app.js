import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { env } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import siteRoutes from "./routes/siteRoutes.js";
import { webhook } from "./controllers/paymentController.js";

export const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
// Razorpay signs the raw body, so this must come before express.json()
app.post("/api/payments/webhook", express.raw({ type: "application/json" }), webhook);
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", siteRoutes);
app.use("/api", (req, res) => res.status(404).json({ message: "Route not found" }));

// Production: serve the built React app from the same server
const dist = fileURLToPath(new URL("../../Client/dist", import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res, next) => (req.method === "GET" ? res.sendFile("index.html", { root: dist }) : next()));
}

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.name === "ValidationError" || err.name === "CastError")
    return res.status(400).json({ message: err.message });
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? "Server error" : "Invalid request" });
});
