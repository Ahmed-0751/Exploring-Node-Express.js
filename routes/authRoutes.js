const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/multerMiddleware");

// console.log(upload);
// console.log("UPLOAD MIDDLEWARE:", upload.storage);
// console.log(typeof upload);

const {
  registerUser,
  loginUser,
  getMyProfile,
  forgotPassword,
  verifyOtp,
  updateProfile,
  resetPassword,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgotPasssword", forgotPassword);
router.post("/verifyOtp", verifyOtp);
router.post("/resetPassword", resetPassword);
router.get("/myProfile", protect, getMyProfile);
router.put(
  "/updateProfile/:id",
  protect,
  upload.fields([
    { name: "profilePicture", maxCount: 1 }
  ]),
  updateProfile
);

module.exports = router;