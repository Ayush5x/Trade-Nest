import { Router } from "express";
import { listPurchases } from "../controllers/adminController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth, requireAdmin);
router.get("/purchases", listPurchases);

export default router;
