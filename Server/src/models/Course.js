import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 }, // rupees
    image: { type: String, required: true }, // file name inside uploads/
    // Only buyers and admins may see this (video links, notes, ...)
    content: { type: String, default: "", select: false },
    // Deleted courses are hidden, so old buyers and purchase records stay intact
    isDeleted: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Course = mongoose.model("Course", courseSchema);

export const publicCourse = (course) => ({
  id: course.id,
  title: course.title,
  description: course.description,
  price: course.price,
  imageUrl: `/uploads/${course.image}`,
  createdAt: course.createdAt,
});
