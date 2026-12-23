import { Router } from "express";
import { login, logout, whoami } from "../controllers/authController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/whoami", requireAuth, whoami);

export default router;
