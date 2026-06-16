const express = require('express');
const router = express.Router();

// Mock data for the Burndown Chart
// In a real app, you would calculate this from your Tasks/Sprints MongoDB collection
router.get('/burndown', (req, res) => {
  const burndownData = [
    { day: 'Day 1', ideal: 100, actual: 100 },
    { day: 'Day 2', ideal: 80, actual: 95 },
    { day: 'Day 3', ideal: 60, actual: 70 },
    { day: 'Day 4', ideal: 40, actual: 45 },
    { day: 'Day 5', ideal: 20, actual: 20 },
    { day: 'Day 6', ideal: 0, actual: 5 },
  ];

  res.status(200).json(burndownData);
});

module.exports = router;