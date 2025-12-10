import express from "express";
import { 
  registerUser, 
  loginUser, 
  getAllUsers, 
  getUserById,
  updateUserProfile  // ✅ added for edit profile feature
} from "../controllers/userController.js";

const router = express.Router();

/* -----------------------------------------------
   USER ROUTES
------------------------------------------------ */

// ✅ Register a new user
// POST → http://127.0.0.1:5000/api/users/register
router.post("/register", registerUser);

// ✅ Login user
// POST → http://127.0.0.1:5000/api/users/login
router.post("/login", loginUser);

// ✅ Fetch all users
// GET → http://127.0.0.1:5000/api/users/all
router.get("/all", getAllUsers);

// ✅ Fetch a single user by ID
// GET → http://127.0.0.1:5000/api/users/:id
router.get("/:id", getUserById);

// ✅ Update user profile
// PUT → http://127.0.0.1:5000/api/users/:id
router.put("/:id", updateUserProfile);

export default router;
