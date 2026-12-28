// Practical 9: Express RESTful CRUD API (Test with Postman)
// Install: npm install express
// GET/POST /api/books | GET/PUT/DELETE /api/books/:id
const express = require("express");
const app = express();
app.use(express.json());

let books = [{ id: 1, title: "Clean Code", author: "Robert Martin" }];
let nextId = 2;

app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.status(404).json({ error: "Not found" });
  res.status(200).json(book);
});

app.post("/api/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ error: "Title & author required" });

  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json(book);
});

app.put("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.status(404).json({ error: "Not found" });

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  res.status(200).json(book);
});

app.delete("/api/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  books.splice(index, 1);
  res.status(200).json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server on http://localhost:5000"));
