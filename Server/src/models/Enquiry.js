import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    type: { type: String, enum: ["contact", "consultation"], required: true },
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 200 },
    phone: { type: String, maxlength: 30 },
    course: { type: String, maxlength: 100 },
    message: { type: String, maxlength: 2000 },
    handled: { type: Boolean, default: false },
  },
  { timestamps: true }
);
export const Enquiry = mongoose.model("Enquiry", schema);
