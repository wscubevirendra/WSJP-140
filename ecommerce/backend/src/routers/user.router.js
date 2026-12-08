import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { register, read, readById, login, verifyOtp, getMe } from "../controllers/user.controller.js";
const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", protect, read);
router.get("/:id", readById);
router.post("/verify-otp", verifyOtp);
router.get("/check-auth", protect, getMe)

export default router;