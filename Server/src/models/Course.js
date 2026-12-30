import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    level: { type: String, required: true, trim: true, maxlength: 40 },
    rating: { type: String, default: "", trim: true, maxlength: 20 },
    students: { type: String, default: "", trim: true, maxlength: 40 },
    price: { type: String, required: true, trim: true, maxlength: 40 },
    oldPrice: { type: String, default: "", trim: true, maxlength: 40 },
    duration: { type: String, required: true, trim: true, maxlength: 40 },
    image: { type: String, required: true, trim: true, maxlength: 500 },
    badge: { type: String, default: "", trim: true, maxlength: 50 },
    description: { type: String, default: "", trim: true, maxlength: 2000 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

courseSchema.index({ title: 1 }, { unique: true });

export const Course = mongoose.model("Course", courseSchema);
