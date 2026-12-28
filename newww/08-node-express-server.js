// Practical 8: Node.js + Express Server (Middleware, Router, Controller, Env Vars)
// Install: npm install express dotenv
require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Controller
const getHello = (req, res) => {
  res.json({ message: `Hello, ${req.params.name}` });
};

// Router
const router = express.Router();
router.get("/hello/:name", getHello);
app.use("/api", router);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
