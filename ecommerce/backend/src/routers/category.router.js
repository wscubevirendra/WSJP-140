import { Router } from "express";
import { create, deleteById, read, readById, statusUpdate, updateById } from "../controllers/category.controller.js";
const router = Router();
import { protect, authorize } from "../middleware/auth.js";

router.post("/create", protect, authorize('admin', 'superadmin'), create);
router.get("/", read);
router.get("/:id", readById);
router.patch("/status-update/:id", protect, authorize('admin', 'superadmin'), statusUpdate);
router.delete("/delete/:id", protect, authorize('admin', 'superadmin'), deleteById);
router.put("/update/:id", protect, authorize('admin', 'superadmin'), updateById);
export default router;