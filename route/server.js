const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const { body, validationResult } = require("express-validator");
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

//Initialize SQLite database
const db = new sqlite3.Database(":memory:");

const loginValidation = [
  body("username").isString().trim().notEmpty().isLength({ max: 100 }),
  body("password").isString().notEmpty().isLength({ max: 200 }),
];

db.serialize(() => {
  db.run(
    "CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT NOT NULL, password TEXT NOT NULL, name TEXT, email TEXT)",
  );
  db.run(
    "INSERT INTO users (id, username, password, name, email) VALUES (?, ?, ?, ?, ?)",
    [1, "admin", "supersecretPass123", "Administrator", "admin@example.com"],
  );
  db.run(
    "INSERT INTO users (id, username, password, name, email) VALUES (?, ?, ?, ?, ?)",
    [2, "john-doe", "userpass2026", "John Doe", "john@example.com"],
  );
});

//VULNERABLE ROUTE (Demostration)

app.post("/vulnerable", (req, res) => {
  const { username, password } = req.body;
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  db.all(query, [], (err, rows) => {
    if (err) {
      // ALWAYS return a response on error
      return res.status(500).json({ error: err.message });
    }

    if (rows.length > 0) {
      // ALWAYS return a response on success
      return res.json({ message: "Login successful!", user: rows[0] });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  });
});
app.post("/api/vulnerable/login", loginValidation, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  //UNSAFE: Direct string concatenation - vulnerable to SQL injection
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  db.get(query, (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    if (row) {
      res.json({ message: "Login successful", user: row });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

//SECURE ROUTE Input Validation and Parameterized Queries
app.post("/api/secure/login", loginValidation, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  //SAFE:(parameterized query)
  const query = `SELECT id, username, name, email FROM users WHERE username = ? AND password = ?`;
  db.get(query, [username, password], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    if (row) {
      res.json({ message: "Login successful", user: row });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
