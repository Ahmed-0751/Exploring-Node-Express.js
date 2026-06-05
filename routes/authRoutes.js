const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  registerUser,
  loginUser,
  getMyProfile,
  forgotPassword,
  verifyOtp,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgotPasssword", forgotPassword);
router.post("/verifyOtp", verifyOtp);
router.get("/myProfile", protect, getMyProfile);

module.exports = router;