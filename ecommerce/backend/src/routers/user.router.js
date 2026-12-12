import { Router } from "express";
import { authorize, protect } from "../middleware/auth.js";
import { register, read, readById, login, verifyOtp, getMe } from "../controllers/user.controller.js";
const router = Router();

router.get("/check-auth", protect, getMe)
router.get("/", protect,authorize('admin','superadmin'), read);
router.post("/register", register);
router.post("/login", login);
router.get("/:id", readById);

router.post("/verify-otp", verifyOtp);


export default router;