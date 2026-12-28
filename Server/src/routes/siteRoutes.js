import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { createOrder, myPayments, verifyPayment } from "../controllers/paymentController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { Course } from "../models/Course.js";
import { Enquiry } from "../models/Enquiry.js";

const router = Router();

router.get("/courses", async (req, res) => res.json({ courses: await Course.find({ active: true }).sort("createdAt") }));

router.post("/enquiries", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), async (req, res) => {
  const { type, name, email, phone, course, message } = req.body ?? {};
  await Enquiry.create({ type, name, email, phone, course, message });
  res.status(201).json({ message: "Thank you, we will contact you soon" });
});

router.post("/payments/order", requireAuth, createOrder);
router.post("/payments/verify", requireAuth, verifyPayment);
router.get("/payments/mine", requireAuth, myPayments);

export default router;
