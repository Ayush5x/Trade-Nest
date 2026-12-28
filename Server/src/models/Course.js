import mongoose from "mongoose";

const text = { type: String, trim: true, default: "" };
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 }, // rupees
    oldPrice: { type: Number, min: 0, default: 0 },
    category: text, level: text, duration: text, image: text, badge: text, rating: text, students: text,
    contentUrl: { ...text, select: false }, // only buyers and admin see this
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);
export const Course = mongoose.model("Course", schema);
