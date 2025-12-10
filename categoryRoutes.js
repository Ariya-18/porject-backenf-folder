import express from "express";
import {
  addCategory,
  getCategoriesByUser,
  deleteCategory
} from "../controllers/categoryController.js";

const router = express.Router();

// ✅ Add new category
router.post("/", addCategory);

// ✅ Get categories by user
router.get("/", getCategoriesByUser);

// ✅ Delete category
router.delete("/:id", deleteCategory);

export default router;
