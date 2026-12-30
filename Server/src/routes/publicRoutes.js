import { Router } from "express";
import { createInquiry, listApprovedTestimonials, listPublishedCourses } from "../controllers/publicController.js";

const router = Router();

router.get("/courses", listPublishedCourses);
router.post("/inquiries", createInquiry);
router.get("/testimonials", listApprovedTestimonials);

export default router;
