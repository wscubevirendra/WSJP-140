import { Router } from "express";
import { create, deleteById, fieldUpdate, read, readById, statusUpdate, updateById,uploadImages } from "../controllers/product.controller.js";
const router = Router();

router.post("/create", create);
router.get("/", read);
router.get("/:id", readById);
router.patch("/status-update/:id", statusUpdate);
router.delete("/delete/:id", deleteById);
router.put("/update/:id", updateById);
router.patch("/flag-update/:id", fieldUpdate);
router.post("/product/upload-images/:id",uploadImages)

export default router;