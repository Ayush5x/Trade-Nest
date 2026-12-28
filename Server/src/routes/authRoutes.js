import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { login, logout, register, whoami } from "../controllers/authController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { message: "Too many attempts, try later" } });

router.post("/register", limit, register);
router.post("/login", limit, login);
router.post("/logout", logout);
router.get("/whoami", requireAuth, whoami);

export default router;
