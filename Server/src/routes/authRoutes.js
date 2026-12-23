import { Router } from "express";
import { login, logout, signup, whoami } from "../controllers/authController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/whoami", requireAuth, whoami);

export default router;
