const db = require("../config/db");

const setBudget = (req, res) => {

  const userId = req.user.id;

  const {
    month,
    year,
    budgetLimit
  } = req.body;

  db.query(
    `
    SELECT *
    FROM budgets
    WHERE user_id = ?
    AND month = ?
    AND year = ?
    `,
    [userId, month, year],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (results.length > 0) {

        db.query(
          `
          UPDATE budgets
          SET budget_limit = ?
          WHERE user_id = ?
          AND month = ?
          AND year = ?
          `,
          [
            budgetLimit,
            userId,
            month,
            year
          ],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message:
                "Budget updated successfully"
            });
          }
        );

      } else {

        db.query(
          `
          INSERT INTO budgets
          (user_id, month, year, budget_limit)
          VALUES (?, ?, ?, ?)
          `,
          [
            userId,
            month,
            year,
            budgetLimit
          ],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message:
                "Budget created successfully"
            });
          }
        );

      }
    }
  );
};
const getBudgetStatus = (req, res) => {
  const userId = req.user.id;

  const month = parseInt(req.query.month);
  const year = parseInt(req.query.year);

  // Get Budget
  db.query(
    `
    SELECT budget_limit
    FROM budgets
    WHERE user_id = ?
    AND month = ?
    AND year = ?
    `,
    [userId, month, year],
    (err, budgetResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (budgetResult.length === 0) {
        return res.status(404).json({
          message: "Budget not found"
        });
      }

      const budget = Number(
        budgetResult[0].budget_limit
      );

      // Get Total Expenses
      db.query(
        `
        SELECT IFNULL(SUM(amount),0) AS spent
        FROM expenses
        WHERE user_id = ?
        AND MONTH(expense_date) = ?
        AND YEAR(expense_date) = ?
        `,
        [userId, month, year],
        (err, expenseResult) => {

          if (err) {
            return res.status(500).json(err);
          }

          const spent = Number(
            expenseResult[0].spent
          );

          const remaining = budget - spent;

          const percentage =
            (spent / budget) * 100;

          let status = "Healthy";

          if (percentage >= 80) {
            status = "Warning";
          }

          if (percentage >= 100) {
            status = "Exceeded";
          }

          res.json({
            budget,
            spent,
            remaining,
            percentage: Number(
              percentage.toFixed(2)
            ),
            status
          });
        }
      );
    }
  );
};
module.exports = {
  setBudget,
  getBudgetStatus
};