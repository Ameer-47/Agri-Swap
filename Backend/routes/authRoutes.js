const express = require("express");
const { signup, login, googleLogin, getCurrentUser } = require("../controllers/authController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/auth/signup - Register new user account
router.post("/signup", signup);

// POST /api/auth/login - Authenticate user and return JWT
router.post("/login", login);

// POST /api/auth/google - Verify Google ID token and issue JWT
router.post("/google", googleLogin);

// GET /api/auth/me - Return authenticated user profile (JWT protected)
router.get("/me", authenticateToken, getCurrentUser);

module.exports = router;
