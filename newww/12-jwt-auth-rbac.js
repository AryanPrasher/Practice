// Practical 12: JWT Authentication & Role-Based Authorization
// Install: npm install express jsonwebtoken bcryptjs
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const SECRET = "mysecretkey";
const users = [];

// Verify JWT middleware
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ error: "Invalid token" });
  }
}

// Role middleware
function allowRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) return res.status(403).json({ error: "Forbidden" });
    next();
  };
}

app.post("/api/register", async (req, res) => {
  const { email, password, role = "user" } = req.body;
  const hash = await bcrypt.hash(password, 10);
  users.push({ email, password: hash, role });
  res.status(201).json({ message: "Registered" });
});

app.post("/api/login", async (req, res) => {
  const user = users.find((u) => u.email === req.body.email);
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ email: user.email, role: user.role }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({ message: "Logged in", user: req.user });
});

app.get("/api/admin", verifyToken, allowRole("admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

app.listen(5000, () => console.log("Auth API on http://localhost:5000"));
