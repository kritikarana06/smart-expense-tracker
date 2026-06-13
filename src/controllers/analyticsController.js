const db = require("../config/db");

const getDashboardSummary = (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT
      IFNULL(SUM(amount), 0) AS totalExpenses,
      COUNT(*) AS totalTransactions,
      IFNULL(AVG(amount), 0) AS averageExpense
    FROM expenses
    WHERE user_id = ?
    `,
    [userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results[0]);
    }
  );
};
const getCategoryAnalytics = (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT
      category,
      SUM(amount) AS total
    FROM expenses
    WHERE user_id = ?
    GROUP BY category
    ORDER BY total DESC
    `,
    [userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results);
    }
  );
};
const getMonthlyTrends = (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT
      DATE_FORMAT(expense_date, '%Y-%m') AS month,
      SUM(amount) AS total
    FROM expenses
    WHERE user_id = ?
    GROUP BY month
    ORDER BY month
    `,
    [userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results);
    }
  );
};
module.exports = {
  getDashboardSummary,
  getCategoryAnalytics,
  getMonthlyTrends
};