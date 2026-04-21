import express from "express";
import {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controller/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import {
  isVendorOrAdmin,
} from "../middleware/roleMiddleware.js";

import upload, { optimizeImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public
router.get("/", getProducts);
router.get("/:id", getSingleProduct);

// Vendor/Admin
router.post(
  "/",
  protect,
  isVendorOrAdmin,
  upload.single("image"),
  optimizeImage,
  createProduct
);
router.put("/:id", protect, isVendorOrAdmin, updateProduct);
router.delete("/:id", protect, isVendorOrAdmin, deleteProduct);

export default router;