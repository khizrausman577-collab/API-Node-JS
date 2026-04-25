// const express = require("express");
// const { Pool } = require("pg");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // Neon DB connection
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: { rejectUnauthorized: false }
// });

// // Home test route
// app.get("/", (req, res) => {
//   res.send("Library API Running");
// });

// // GET books
// app.get("/books", async (req, res) => {
//   const result = await pool.query("SELECT * FROM books");
//   res.json(result.rows);
// });

// // ADD book
// app.post("/books", async (req, res) => {
//   const { title, author_id, category_id, published_year } = req.body;

//   const result = await pool.query(
//     "INSERT INTO books (title, author_id, category_id, published_year) VALUES ($1,$2,$3,$4) RETURNING *",
//     [title, author_id, category_id, published_year]
//   );

//   res.json(result.rows[0]);
// });

// // DELETE book
// app.delete("/books/:id", async (req, res) => {
//   const id = req.params.id;

//   await pool.query("DELETE FROM books WHERE book_id=$1", [id]);

//   res.send("Deleted");
// });

// // GET members
// app.get("/members", async (req, res) => {
//   const result = await pool.query("SELECT * FROM members");
//   res.json(result.rows);
// });

// // ADD member
// app.post("/members", async (req, res) => {
//   const { name, email } = req.body;

//   const result = await pool.query(
//     "INSERT INTO members (name,email) VALUES ($1,$2) RETURNING *",
//     [name, email]
//   );

//   res.json(result.rows[0]);
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");

// app.get("/", (req, res) => {
//   res.send("OK WORKING");
// });

// });



const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("SERVER WORKING");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});