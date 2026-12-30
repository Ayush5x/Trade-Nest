import mongoose from "mongoose";
import { Course } from "../models/Course.js";
import { Inquiry } from "../models/Inquiry.js";
import { Testimonial } from "../models/Testimonial.js";
import { User } from "../models/User.js";

const courseFields = [
  "title", "category", "level", "rating", "students", "price", "oldPrice",
  "duration", "image", "badge", "description", "isPublished",
];
const testimonialFields = ["name", "course", "review", "rating", "isApproved"];

function pick(body, fields) {
  return Object.fromEntries(fields.filter((field) => body?.[field] !== undefined).map((field) => [field, body[field]]));
}

function validId(id) {
  return mongoose.isValidObjectId(id);
}

export async function getOverview(req, res) {
  const [courses, publishedCourses, newInquiries, totalInquiries, pendingTestimonials, users] = await Promise.all([
    Course.countDocuments(),
    Course.countDocuments({ isPublished: true }),
    Inquiry.countDocuments({ status: "new" }),
    Inquiry.countDocuments(),
    Testimonial.countDocuments({ isApproved: false }),
    User.countDocuments(),
  ]);
  res.json({ overview: { courses, publishedCourses, newInquiries, totalInquiries, pendingTestimonials, users } });
}

export async function listAdminCourses(req, res) {
  const courses = await Course.find().sort({ updatedAt: -1 });
  res.json({ courses });
}

export async function createCourse(req, res) {
  const course = await Course.create(pick(req.body, courseFields));
  res.status(201).json({ course });
}

export async function updateCourse(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid course id" });
  const course = await Course.findByIdAndUpdate(req.params.id, { $set: pick(req.body, courseFields) }, {
    new: true,
    runValidators: true,
  });
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json({ course });
}

export async function deleteCourse(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid course id" });
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json({ message: "Course deleted" });
}

export async function listInquiries(req, res) {
  const filter = {};
  if (req.query.status) {
    if (!["new", "contacted", "closed"].includes(req.query.status)) {
      return res.status(400).json({ message: "Invalid inquiry status" });
    }
    filter.status = req.query.status;
  }
  if (req.query.type) {
    if (!["contact", "consultation"].includes(req.query.type)) {
      return res.status(400).json({ message: "Invalid inquiry type" });
    }
    filter.type = req.query.type;
  }
  const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 }).limit(500);
  res.json({ inquiries });
}

export async function updateInquiryStatus(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid inquiry id" });
  if (!["new", "contacted", "closed"].includes(req.body?.status)) {
    return res.status(400).json({ message: "Invalid inquiry status" });
  }
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { $set: { status: req.body.status } },
    { new: true, runValidators: true }
  );
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });
  res.json({ inquiry });
}

export async function deleteInquiry(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid inquiry id" });
  const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
  if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });
  res.json({ message: "Inquiry deleted" });
}

export async function listAdminTestimonials(req, res) {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 });
  res.json({ testimonials });
}

export async function createTestimonial(req, res) {
  const testimonial = await Testimonial.create({ ...pick(req.body, testimonialFields), isApproved: false });
  res.status(201).json({ testimonial });
}

export async function updateTestimonial(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid testimonial id" });
  const testimonial = await Testimonial.findByIdAndUpdate(
    req.params.id,
    { $set: pick(req.body, testimonialFields) },
    { new: true, runValidators: true }
  );
  if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
  res.json({ testimonial });
}

export async function deleteTestimonial(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid testimonial id" });
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
  res.json({ message: "Testimonial deleted" });
}

export async function listUsers(req, res) {
  const users = await User.find().select("name email role isActive createdAt").sort({ createdAt: -1 }).limit(500);
  res.json({ users });
}

export async function updateUserStatus(req, res) {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid user id" });
  if (typeof req.body?.isActive !== "boolean") {
    return res.status(400).json({ message: "isActive must be true or false" });
  }
  if (req.params.id === req.user.id) {
    return res.status(400).json({ message: "You cannot change your own account status" });
  }
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.role === "admin") return res.status(403).json({ message: "Admin accounts cannot be changed here" });
  user.isActive = req.body.isActive;
  await user.save();
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive } });
}
