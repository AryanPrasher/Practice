// Mini MERN Backend: Express + Mongoose + JWT + CRUD
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "dev_secret";

const User = mongoose.model("User", new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}));

const Task = mongoose.model("Task", new mongoose.Schema({
  title: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}));

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ error: "Invalid token" });
  }
};

app.post("/api/register", async (req, res) => {
  const password = await bcrypt.hash(req.body.password, 10);
  await User.create({ email: req.body.email, password });
  res.status(201).json({ message: "Registered" });
});

app.post("/api/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1d" });
  res.json({ token });
});

app.get("/api/tasks", auth, async (req, res) => {
  res.json(await Task.find({ owner: req.user.id }));
});

app.post("/api/tasks", auth, async (req, res) => {
  res.status(201).json(await Task.create({ title: req.body.title, owner: req.user.id }));
});

app.put("/api/tasks/:id", auth, async (req, res) => {
  res.json(await Task.findByIdAndUpdate(req.params.id, { title: req.body.title }, { new: true }));
});

app.delete("/api/tasks/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/miniMern")
  .then(() => app.listen(PORT, () => console.log(`Server on ${PORT}`)));
