const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  getDashboardSummary,
  getCategoryAnalytics,
  getMonthlyTrends
} = require("../controllers/analyticsController");
router.get(
  "/dashboard",
  authMiddleware,
  getDashboardSummary
);
router.get(
  "/category",
  authMiddleware,
  getCategoryAnalytics
);
router.get(
  "/trends",
  authMiddleware,
  getMonthlyTrends
);

module.exports = router;