import { Router } from "express";
import { createOrder, myCourses, verifyPayment } from "../controllers/paymentController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);
router.post("/order", createOrder);
router.post("/verify", verifyPayment);
router.get("/my-courses", myCourses);

export default router;
