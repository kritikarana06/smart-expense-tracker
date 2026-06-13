const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Check if email already exists
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) {
          return res.status(500).json(err);
        }

        if (results.length > 0) {
          return res.status(400).json({
            message: "Email already registered"
          });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users(name,email,password) VALUES(?,?,?)",
          [name, email, hashedPassword],
          (err, result) => {
            if (err) {
              return res.status(500).json(err);
            }

            res.status(201).json({
              message: "User registered successfully"
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};
const login = (req, res) => {
  try {
    const { email, password } = req.body;

    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) {
          return res.status(500).json(err);
        }

        if (results.length === 0) {
          return res.status(400).json({
            message: "Invalid email or password"
          });
        }

        const user = results[0];

        const isMatch = await bcrypt.compare(
          password,
          user.password
        );

        if (!isMatch) {
          return res.status(400).json({
            message: "Invalid email or password"
          });
        }

        const token = jwt.sign(
          {
            id: user.id,
            email: user.email
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "1d"
          }
        );

        res.status(200).json({
          message: "Login successful",
          token
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};
const getProfile = (req, res) => {

  const userId = req.user.id;

  db.query(
    "SELECT id,name,email FROM users WHERE id = ?",
    [userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(results[0]);
    }
  );
};
module.exports = {
  register,
  login,
  getProfile
};