import { Router } from "express";
import {
  createCourse,
  createTestimonial,
  deleteCourse,
  deleteInquiry,
  deleteTestimonial,
  getOverview,
  listAdminCourses,
  listAdminTestimonials,
  listInquiries,
  listUsers,
  updateCourse,
  updateInquiryStatus,
  updateTestimonial,
  updateUserStatus,
} from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth, requireAdmin);

router.get("/overview", getOverview);
router.get("/courses", listAdminCourses);
router.post("/courses", createCourse);
router.patch("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);
router.get("/inquiries", listInquiries);
router.patch("/inquiries/:id/status", updateInquiryStatus);
router.delete("/inquiries/:id", deleteInquiry);
router.get("/testimonials", listAdminTestimonials);
router.post("/testimonials", createTestimonial);
router.patch("/testimonials/:id", updateTestimonial);
router.delete("/testimonials/:id", deleteTestimonial);
router.get("/users", listUsers);
router.patch("/users/:id/status", updateUserStatus);

export default router;
