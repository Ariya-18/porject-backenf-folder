import db from "../config/db.js";
import bcrypt from "bcrypt";

// ✅ Register User
export const registerUser = async (req, res) => {
  const { name, email, username, password, phone, gender, dob, currency } = req.body;

  if (!name || !email || !username || !password) {
    return res.status(400).json({ message: "All required fields must be filled!" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO user (name, email, username, password, phone, gender, dob, currency, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())",
      [name, email, username, hashedPassword, phone, gender, dob, currency],
      (err, result) => {
        if (err) {
          console.error("❌ MySQL Insert Error:", err);
          return res.status(500).json({ message: "Error creating account", error: err.message });
        }
        res.status(201).json({ message: "✅ Account created successfully!" });
      }
    );
  } catch (error) {
    console.error("❌ Error hashing password:", error);
    res.status(500).json({ message: "Server error while creating account" });
  }
};

// ✅ Login User
export const loginUser = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required!" });
  }

  db.query("SELECT * FROM user WHERE username = ?", [username], async (err, result) => {
    if (err) {
      console.error("❌ Database query error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "User not found!" });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password!" });
    }

    // ✅ If login is successful, send user data (token can be added later)
    res.status(200).json({
      message: "✅ Login successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        currency: user.currency,
      },
    });
  });
};

// ✅ Fetch all users
export const getAllUsers = (req, res) => {
  db.query(
    "SELECT id, name, email, username, phone, gender, dob, currency, created_at FROM user ORDER BY id DESC",
    (err, result) => {
      if (err)
        return res.status(500).json({ message: "Database error", error: err.message });
      res.status(200).json(result);
    }
  );
};

// ✅ Fetch single user by ID (for userdetails page)
// ✅ Get user by ID
export const getUserById = (req, res) => {
  const { id } = req.params;

  // Use correct table name 'user'
  const query = `
    SELECT 
      id, name, email, username, phone, gender, currency, created_at 
    FROM user 
    WHERE id = ?
  `;

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(result[0]);
  });
};
// ✅ Update user profile
export const updateUserProfile = (req, res) => {
  const userId = req.params.id;
  const { name, phone, gender, currency } = req.body;

  if (!name || !userId) {
    return res.status(400).json({ message: "Name and User ID are required." });
  }

  const sql = `
    UPDATE user
    SET name = ?, phone = ?, gender = ?, currency = ?
    WHERE id = ?
  `;

  db.query(sql, [name, phone, gender, currency, userId], (err, result) => {
    if (err) {
      console.error("❌ Update Profile Error:", err);
      return res.status(500).json({ message: "Error updating profile", error: err.message });
    }

    res.status(200).json({ message: "✅ Profile updated successfully!" });
  });
};
