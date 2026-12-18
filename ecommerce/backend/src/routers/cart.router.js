import express from "express";

import {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    mergeCart
} from "../controllers/cart.controller.js";

import { protect } from "../middleware/auth.js";
const router = express.Router();
router.use(protect);
router.post("/add", addToCart);
router.get("/", getCart);
router.put("/update/:productId", updateCartQuantity);
router.delete("/remove/:productId", removeFromCart);
router.delete("/clear", clearCart);
router.post("/merge", mergeCart);

export default router;