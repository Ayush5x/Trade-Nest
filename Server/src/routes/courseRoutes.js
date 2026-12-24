import { Router } from "express";
import {
  createCourse,
  deleteCourse,
  getCourse,
  getCourseContent,
  listCourses,
  updateCourse,
} from "../controllers/courseController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { uploadImage } from "../middleware/uploadImage.js";

const router = Router();

// Everyone
router.get("/", listCourses);
router.get("/:id", getCourse);

// Buyers (and admins)
router.get("/:id/content", requireAuth, getCourseContent);

// Admin only
router.post("/", requireAuth, requireAdmin, uploadImage, createCourse);
router.patch("/:id", requireAuth, requireAdmin, uploadImage, updateCourse);
router.delete("/:id", requireAuth, requireAdmin, deleteCourse);

export default router;
