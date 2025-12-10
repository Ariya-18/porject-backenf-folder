import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import db from "./config/db.js";

// 🧩 Import routes
import expenseRoutes from "./routes/expenseRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();

/* -------------------------------------------
   🧩 Middleware Setup
-------------------------------------------- */
app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(bodyParser.json());
app.use(express.json());

/* -------------------------------------------
   🧩 MySQL Connection Test
-------------------------------------------- */
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

/* -------------------------------------------
   🧩 API Routes
-------------------------------------------- */
app.use("/api/expenses", expenseRoutes);     // 💰 Expense CRUD
app.use("/api/users", userRoutes);           // 👤 User registration/login
app.use("/api/categories", categoryRoutes);  // 🏷️ Category management
app.use("/api/auth", authRoutes);            // ✉️ OTP / password reset
app.use("/api/reports", reportRoutes);       // 📊 Report generation

console.log("✅ All routes loaded successfully!");


/* -------------------------------------------
   🧩 Root Test Route
-------------------------------------------- */
app.get("/", (req, res) => {
  res.send("💰 Expense Tracker API (SQL version) is running...");
});


/* -------------------------------------------
   🧩 Server Start (with Auto Port Recovery)
-------------------------------------------- */
const PORT = process.env.PORT || 5000;

const startServer = (port) => {
  try {
    const server = app.listen(port, "127.0.0.1", () => {
      console.log(`🚀 Server running at http://127.0.0.1:${port}`);
    });

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(`⚠️ Port ${port} is busy, trying another one...`);
        const newPort = Math.floor(Math.random() * 1000) + 5001;
        startServer(newPort);
      } else {
        console.error("❌ Server Error:", err);
      }
    });
  } catch (err) {
    console.error("💥 Unexpected Server Error:", err);
  }
};

// ✅ Start server
startServer(PORT);
