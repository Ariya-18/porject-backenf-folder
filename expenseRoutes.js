import express from "express";
import {
  getExpenses,
  addExpense,
  getExpenseById,
  updateExpense,
  deleteExpense
} from "../controllers/expenseController.js";

const router = express.Router();

// Get all expenses
router.get("/", getExpenses);

// Add a new expense
router.post("/", addExpense);

// Get a single expense by ID
router.get("/:id", getExpenseById);

// Update an expense by ID
router.put("/:id", updateExpense);

// Delete an expense by ID
router.delete("/:id", deleteExpense);

export default router;
