const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["POST", "GET"],
    credentials: true,
  })
);
app.use(express.json());

const port = 8081;

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "campuscheck",
});

app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const checkUserQuery = "SELECT * FROM login WHERE email = ?";
  db.query(checkUserQuery, [email], (err, data) => {
    if (err) {
      console.error("Error checking user:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (data.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const insertUserQuery =
      "INSERT INTO login (`name`, `email`, `password`) VALUES (?)";
    const values = [name, email, password];

    db.query(insertUserQuery, [values], (err, result) => {
      if (err) {
        console.error("Error inserting user:", err);
        return res.status(500).json({ message: "Insert failed", error: err });
      }

      return res
        .status(200)
        .json({ message: "User registered successfully", result });
    });
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM login WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    if (data.length > 0) {
      return res.json({ message: "Login successful" });
    } else {
      return res.status(400).json({ message: "Invalid credentials" });
    }
  });
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL!");
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
