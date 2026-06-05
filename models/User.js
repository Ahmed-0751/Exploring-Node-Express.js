const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  phone: {
    type: String,
  },

  profilePicture: {
    type: String,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["host", "guest"],
    default: "host",
  },

  otp: {
    type: String,
  },
  
  otpExpiration: {
    type: Date,
  },
  
  isVerified: {
    type: Boolean,
    default: false,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;