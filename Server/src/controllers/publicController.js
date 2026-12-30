import { Course } from "../models/Course.js";
import { Inquiry } from "../models/Inquiry.js";
import { Testimonial } from "../models/Testimonial.js";

export async function listPublishedCourses(req, res) {
  const courses = await Course.find({ isPublished: true }).sort({ createdAt: -1 });
  res.json({ courses });
}

export async function createInquiry(req, res) {
  const { name, email, phone = "", course = "", message, type } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return res.status(400).json({ message: "A valid name is required" });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: "A valid email is required" });
  }
  if (typeof message !== "string" || !message.trim() || message.trim().length > 5000) {
    return res.status(400).json({ message: "A message is required (maximum 5000 characters)" });
  }
  if (!["contact", "consultation"].includes(type)) {
    return res.status(400).json({ message: "Invalid inquiry type" });
  }
  if (typeof phone !== "string" || typeof course !== "string") {
    return res.status(400).json({ message: "Phone and course must be text values" });
  }

  const inquiry = await Inquiry.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim().slice(0, 40),
    course: course.trim().slice(0, 120),
    message: message.trim(),
    type,
  });
  res.status(201).json({ message: "Request received", inquiry: { id: inquiry.id } });
}

export async function listApprovedTestimonials(req, res) {
  const testimonials = await Testimonial.find({ isApproved: true })
    .select("name course review rating createdAt")
    .sort({ createdAt: -1 });
  res.json({ testimonials });
}
