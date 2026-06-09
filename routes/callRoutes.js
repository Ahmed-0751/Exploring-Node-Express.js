const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createCall,
  getScheduledCalls,
} = require("../controllers/callController");

console.log("protect:", typeof protect);
console.log("createCall:", typeof createCall);
router.post("/createCall", protect, createCall);
router.get("/scheduledCalls", protect, getScheduledCalls);

module.exports = router;   