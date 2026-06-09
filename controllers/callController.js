const Call = require("../models/Call");


console.log("Call =", Call);
console.log("typeof Call =", typeof Call);
console.log("findOne:", Call?.findOne);

const createCall = async (req, res) => {
  try {
    const { title, description, scheduledAt, reminderAt, type } = req.body;

    const host = req.user._id;

    // 🔴 1. Prevent past calls
    if (new Date(scheduledAt) < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Cannot schedule call in the past",
      });
    }

    // 🔴 2. Prevent duplicate call (same host + time)
    const existingCall = await Call.findOne({
      host,
      scheduledAt,
    });

    if (existingCall) {
      return res.status(400).json({
        success: false,
        message: "You already have a call at this time",
      });
    }

    const call = await Call.create({
      title,
      description,
      scheduledAt,
      reminderAt,
      type,
      host,
    });

    res.status(201).json({
      success: true,
      data: call,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getScheduledCalls = async (req, res) => {
  try {
    const host = req.user._id;

    const calls = await Call.find({ host });

    res.status(200).json({
      success: true,
      data: calls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { createCall, getScheduledCalls };