import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // ⚠️ Your MySQL password if any
  database: "expense_tracker", // ⚠️ Replace with your actual DB name
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

export default db;
