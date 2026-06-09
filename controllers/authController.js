const User = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, role, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      role,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, role, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyProfile = async(req, res) => {
  try{
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

const forgotPassword = async(req, res) => {
  try{
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else{
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpExpiration = new Date(Date.now() + 10 * 60 * 1000);

      if(user.otp && user.otpExpiration > Date.now()){
        return res.json({
          success: false,
          message: "An OTP has already been sent to this email. Please wait before requesting a new one.",
        })
      }
      user.otp = otp;
      user.otpExpiration = otpExpiration;
      await user.save();
      return res.json({
        success: true,
        message: "OTP sent successfully to email",
        otp: user.otp,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
  });
}
}

const verifyOtp = async(req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    })
  }
  
  if(!user.otp || !user.otpExpiration){
    res.json({
      success: false,
      message: "No OTP found for this user. Please request a new one.",
    })
  }

  if(otp == user.otp && user.otpExpiration > Date.now()){
    res.json({
      success: true,
      message: "OTP verified successfully!",
      data: user,
    });
    user.otp = null;
    user.otpExpiration = null;
    await user.save();
  } else{
    res.json({
      success: false,
      message: "Invalid OTP",
    })
  }
}

const resetPassword = async(req, res) => {
  try{
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

const updateProfile = async(req, res) => {
  try{
    const { name, phone, email } = req.body;
    const { id } = req.params;
    const user = await User.findById(id);

    if(!user){
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.email = email || user.email;

    const profilePicture = req.files?.profilePicture?.[0];


    if (profilePicture) {
      const imagePath = profilePicture.filename || profilePicture.path;
      user.profilePicture = `/uploads/${imagePath}`;
    
    }

    
    await user.save();
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
      file: profilePicture?.originalname,

    });


  } catch(error){
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = { registerUser, loginUser, getMyProfile, forgotPassword, verifyOtp, resetPassword, updateProfile }; 