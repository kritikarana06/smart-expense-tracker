const db = require("../config/db");

const addExpense = (req, res) => {
  try {
    const { amount, category, description, expense_date } = req.body;

    const userId = req.user.id;

    db.query(
      `INSERT INTO expenses
      (user_id, amount, category, description, expense_date)
      VALUES (?, ?, ?, ?, ?)`,
      [
        userId,
        amount,
        category,
        description,
        expense_date
      ],
      (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.status(201).json({
          message: "Expense added successfully"
        });
      }
    );

  } catch (error) {
    res.status(500).json(error);
  }
};
const getExpenses = (req, res) => {

  const userId = req.user.id;

  const search =
    req.query.search || "";

  const category =
    req.query.category || "";

  let query = `
    SELECT *
    FROM expenses
    WHERE user_id = ?
  `;

  const values = [userId];

  if (search) {
    query += `
      AND description LIKE ?
    `;
    values.push(`%${search}%`);
  }

  if (category) {
    query += `
      AND category = ?
    `;
    values.push(category);
  }

  query += `
    ORDER BY expense_date DESC
  `;

  db.query(
    query,
    values,
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results);
    }
  );
};
const getExpenseById = (req, res) => {
  const expenseId = req.params.id;
  const userId = req.user.id;

  db.query(
    `SELECT * FROM expenses
     WHERE id = ? AND user_id = ?`,
    [expenseId, userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (results.length === 0) {
        return res.status(404).json({
          message: "Expense not found"
        });
      }

      res.status(200).json(results[0]);
    }
  );
};
const updateExpense = (req, res) => {
  const expenseId = req.params.id;
  const userId = req.user.id;

  const {
    amount,
    category,
    description,
    expense_date
  } = req.body;

  db.query(
    `UPDATE expenses
     SET amount = ?,
         category = ?,
         description = ?,
         expense_date = ?
     WHERE id = ? AND user_id = ?`,
    [
      amount,
      category,
      description,
      expense_date,
      expenseId,
      userId
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Expense not found"
        });
      }

      res.status(200).json({
        message: "Expense updated successfully"
      });
    }
  );
};
const deleteExpense = (req, res) => {
  const expenseId = req.params.id;
  const userId = req.user.id;

  db.query(
    `DELETE FROM expenses
     WHERE id = ? AND user_id = ?`,
    [expenseId, userId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Expense not found"
        });
      }

      res.status(200).json({
        message: "Expense deleted successfully"
      });
    }
  );
};
module.exports = {
  addExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
};