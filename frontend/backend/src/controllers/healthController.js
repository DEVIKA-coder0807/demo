const mongoose = require("mongoose");
const { successResponse } = require("../utils/apiResponse");
const { isConfigured: isEmailConfigured } = require("../config/smtp");
const cloudinary = require("../config/cloudinary");

const healthCheck = (req, res) => {
  return successResponse(res, {
    message: "Backend is running",
    environment: process.env.NODE_ENV || "development",
    emailService: isEmailConfigured ? "configured" : "not_configured",
  });
};

const sampleTest = (req, res) => {
  const state = mongoose.connection.readyState;
  const connectionState = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  }[state] || "unknown";

  return successResponse(res, {
    message: "Frontend and backend can communicate.",
    database: connectionState,
  });
};

const cloudinaryStatus = (req, res) => {
  const configured = Boolean(cloudinary.config().cloud_name);

  return successResponse(res, {
    message: "Cloudinary configuration status.",
    cloudinary: configured ? "configured" : "missing credentials",
  });
};

module.exports = {
  healthCheck,
  sampleTest,
  cloudinaryStatus,
};
