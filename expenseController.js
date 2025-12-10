import db from "../config/db.js";

/* ---------------------------------------------
   ✅ Fetch All Expenses (Only for Logged-in User)
--------------------------------------------- */
export const getExpenses = (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: "User ID is required!" });
  }

  const query = "SELECT * FROM expenses WHERE user_id = ? ORDER BY id DESC";

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("❌ Database Fetch Error:", err);
      return res.status(500).json({
        message: "Error fetching expenses",
        error: err.message,
      });
    }

    res.status(200).json(result);
  });
};

/* ---------------------------------------------
   ✅ Add a New Expense (Belongs Only to User)
--------------------------------------------- */
export const addExpense = (req, res) => {
  const { description, amount, currency, type, user_id } = req.body;

  if (!description || !amount || !currency || !type || !user_id) {
    return res
      .status(400)
      .json({ message: "All fields (including user_id) are required!" });
  }

  const query = `
    INSERT INTO expenses (description, amount, currency, type, user_id, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  db.query(query, [description, amount, currency, type, user_id], (err, result) => {
    if (err) {
      console.error("❌ Database Insert Error:", err);
      return res
        .status(500)
        .json({ message: "Unable to store transaction", error: err.message });
    }

    res.status(201).json({ message: "✅ Expense added successfully!" });
  });
};

/* ---------------------------------------------
   ✅ Fetch Single Expense by ID (User Ownership)
--------------------------------------------- */
export const getExpenseById = (req, res) => {
  const { id } = req.params;
  const { userId } = req.query;

  const query = "SELECT * FROM expenses WHERE id = ? AND user_id = ?";
  db.query(query, [id, userId], (err, result) => {
    if (err) {
      console.error("❌ Fetch Expense Error:", err);
      return res.status(500).json({ message: "Error fetching expense", error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Expense not found for this user!" });
    }

    res.status(200).json(result[0]);
  });
};

/* ---------------------------------------------
   ✅ Update an Expense (Belongs to User)
--------------------------------------------- */
export const updateExpense = (req, res) => {
  const { id } = req.params;
  const { description, amount, currency, type, user_id } = req.body;

  if (!description || !amount || !currency || !type || !user_id) {
    return res.status(400).json({ message: "All fields (including user_id) are required!" });
  }

  const query = `
    UPDATE expenses
    SET description = ?, amount = ?, currency = ?, type = ?, updated_at = NOW()
    WHERE id = ? AND user_id = ?
  `;

  db.query(query, [description, amount, currency, type, id, user_id], (err, result) => {
    if (err) {
      console.error("❌ Update Expense Error:", err);
      return res.status(500).json({ message: "Error updating expense", error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found for this user!" });
    }

    res.status(200).json({ message: "✅ Expense updated successfully!" });
  });
};

/* ---------------------------------------------
   ✅ Delete an Expense (Belongs to User)
--------------------------------------------- */
export const deleteExpense = (req, res) => {
  const { id } = req.params;
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: "User ID required to delete expense" });
  }

  db.query("DELETE FROM expenses WHERE id = ? AND user_id = ?", [id, userId], (err, result) => {
    if (err) {
      console.error("❌ Delete Expense Error:", err);
      return res.status(500).json({ message: "Error deleting expense", error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found for this user!" });
    }

    res.status(200).json({ message: "🗑️ Expense deleted successfully!" });
  });
};
