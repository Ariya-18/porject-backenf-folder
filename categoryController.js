import db from "../config/db.js";

/* -------------------------------------------
   ✅ Add New Category for a Specific User
-------------------------------------------- */
export const addCategory = (req, res) => {
  const { name, user_id } = req.body;

  if (!name || !user_id) {
    return res.status(400).json({ message: "User ID and category name required!" });
  }

  const query = "INSERT INTO categories (name, user_id, created_at) VALUES (?, ?, NOW())";

  db.query(query, [name, user_id], (err, result) => {
    if (err) {
      // ✅ Handle duplicate entry properly
      if (
        err.code === "ER_DUP_ENTRY" ||
        (err.sqlMessage && err.sqlMessage.includes("unique_user_category"))
      ) {
        return res.status(400).json({ message: "⚠️ You already have this category name!" });
      }

      console.error("❌ Error adding category:", err);
      return res.status(500).json({
        message: "Database error while adding category.",
        error: err.message,
      });
    }

    res.status(201).json({ message: "✅ Category added successfully!" });
  });
};

/* -------------------------------------------
   ✅ Fetch Categories Belonging to a User
-------------------------------------------- */
export const getCategoriesByUser = (req, res) => {
  const { userId } = req.query; // Frontend sends ?userId=#

  if (!userId) {
    return res.status(400).json({ message: "User ID required!" });
  }

  const query = "SELECT * FROM categories WHERE user_id = ? ORDER BY id DESC";

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching categories:", err);
      return res.status(500).json({ message: "Failed to fetch categories.", error: err.message });
    }

    res.status(200).json(results);
  });
};

/* -------------------------------------------
   ✅ Delete a Category (Owned by User)
-------------------------------------------- */
export const deleteCategory = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM categories WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("❌ Error deleting category:", err);
      return res.status(500).json({ message: "Error deleting category", error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Category not found!" });
    }

    res.status(200).json({ message: "🗑️ Category deleted successfully!" });
  });
};
