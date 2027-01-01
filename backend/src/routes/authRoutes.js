import { Router } from "express";
import { login, logout, changePassword, getCurrentUser } from "../controllers/authController.js";
import { requireLogin } from "../middleware/auth.js";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireLogin, getCurrentUser);
router.patch("/change-password", requireLogin, changePassword);

export default router;