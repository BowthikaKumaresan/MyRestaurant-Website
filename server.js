import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your password
  database: "restaurant_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

// API to fetch menu items
app.get("/api/menu", (req, res) => {
  db.query("SELECT * FROM menuItems", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});
