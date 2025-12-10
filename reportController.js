import db from "../config/db.js";

export const generateReport = (req, res) => {
  const { userId, startDate, endDate } = req.body;

  // 🧠 Validate input
  if (!userId || !startDate || !endDate) {
    return res.status(400).json({ message: "User ID, start date, and end date are required!" });
  }

  // 🧩 Main SQL query
  const sql = `
    SELECT 
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense,
      (SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) -
       SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END)) AS balance
    FROM expenses
    WHERE user_id = ? AND DATE(created_at) BETWEEN ? AND ?;
  `;

  db.query(sql, [userId, startDate, endDate], (err, result) => {
    if (err) {
      console.error("❌ Report generation error:", err);
      return res.status(500).json({ message: "Error generating report", error: err.message });
    }

    console.log("✅ Report result:", result);

    res.status(200).json({
      message: "✅ Report generated successfully!",
      report: result[0],
    });
  });
};
