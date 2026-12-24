import mongoose from "mongoose";
import { removeImage, saveImage } from "../middleware/uploadImage.js";
import { Course, publicCourse } from "../models/Course.js";
import { Order } from "../models/Order.js";

// Reads the fields that were sent. On create, every required field must be there.
function readCourseFields(body, isCreate) {
  const fields = {};
  for (const key of ["title", "description"]) {
    if (body[key] === undefined && !isCreate) continue;
    if (typeof body[key] !== "string" || !body[key].trim()) return { error: `${key} is required` };
    fields[key] = body[key].trim();
  }
  if (body.price !== undefined || isCreate) {
    const text = String(body.price ?? "").trim();
    const price = Number(text);
    if (!/^\d+(\.\d{1,2})?$/.test(text) || price < 1) {
      return { error: "price must be a number in rupees, at least 1" };
    }
    fields.price = price;
  }
  if (body.content !== undefined) {
    if (typeof body.content !== "string") return { error: "content must be text" };
    fields.content = body.content;
  }
  return { fields };
}

const findCourse = (id) =>
  mongoose.isValidObjectId(id) ? Course.findOne({ _id: id, isDeleted: false }) : null;

const notFound = (res) => res.status(404).json({ message: "Course not found" });

export async function listCourses(req, res) {
  const courses = await Course.find({ isDeleted: false }).sort({ createdAt: -1 });
  res.json({ courses: courses.map(publicCourse) });
}

export async function getCourse(req, res) {
  const course = await findCourse(req.params.id);
  if (!course) return notFound(res);
  res.json({ course: publicCourse(course) });
}

export async function getCourseContent(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  // Deleted courses are included: people who paid keep their access
  const course = await Course.findById(id).select("+content");
  if (!course) return notFound(res);

  const allowed =
    req.user.role === "admin" ||
    (await Order.findOne({ user: req.user._id, course: course._id, status: "paid" }));
  if (!allowed) return res.status(403).json({ message: "Buy this course to see its content" });

  res.json({ course: { ...publicCourse(course), content: course.content } });
}

export async function createCourse(req, res) {
  const { fields, error } = readCourseFields(req.body ?? {}, true);
  if (error) return res.status(400).json({ message: error });
  if (!req.file) return res.status(400).json({ message: "image is required" });

  const image = await saveImage(req);
  try {
    const course = await Course.create({ ...fields, image, createdBy: req.user._id });
    res.status(201).json({ course: publicCourse(course) });
  } catch (err) {
    await removeImage(image);
    throw err;
  }
}

export async function updateCourse(req, res) {
  const { fields, error } = readCourseFields(req.body ?? {}, false);
  if (error) return res.status(400).json({ message: error });
  if (!req.file && Object.keys(fields).length === 0) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  const course = await findCourse(req.params.id);
  if (!course) return notFound(res);

  const oldImage = course.image;
  course.set(fields);
  if (req.file) course.image = await saveImage(req);
  try {
    await course.save();
  } catch (err) {
    if (req.file) await removeImage(course.image);
    throw err;
  }
  if (req.file) await removeImage(oldImage);
  res.json({ course: publicCourse(course) });
}

export async function deleteCourse(req, res) {
  const course = await findCourse(req.params.id);
  if (!course) return notFound(res);
  course.isDeleted = true;
  await course.save();
  res.json({ message: "Course deleted" });
}
