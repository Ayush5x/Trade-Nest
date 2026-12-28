import mongoose from "mongoose";
import { app } from "./app.js";
import { env } from "./config/env.js";

try {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
} catch (err) {
  console.error("MongoDB connection failed:", err.message);
  process.exit(1);
}

app.listen(env.port, (err) => {
  if (err) {
    console.error("Server could not start:", err.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${env.port}`);
});
