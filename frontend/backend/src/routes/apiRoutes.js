const express = require("express");
const {
  healthCheck,
  sampleTest,
  cloudinaryStatus,
} = require("../controllers/healthController");
const { getSampleItems } = require("../controllers/sampleController");

const router = express.Router();

router.get("/health", healthCheck);
router.get("/test", sampleTest);
router.get("/cloudinary", cloudinaryStatus);
router.get("/sample-items", getSampleItems);

module.exports = router;
