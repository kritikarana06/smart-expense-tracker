const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  setBudget,
  getBudgetStatus
} = require("../controllers/budgetController");

router.post("/", authMiddleware, setBudget);

router.get(
  "/status",
  authMiddleware,
  getBudgetStatus
);

module.exports = router;