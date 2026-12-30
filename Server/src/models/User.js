import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false -> normal queries never return the hash
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["student", "admin"], default: "student", required: true },
    isActive: { type: Boolean, default: true, required: true },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
