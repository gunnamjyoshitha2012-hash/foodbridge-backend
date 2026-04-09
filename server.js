const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ TEST API (FIXED)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ✅ Register API
app.post("/register", (req, res) => {
  const { role, name, email, password } = req.body;

  res.json({
    message: "User registered",
    user: { role, name, email }
  });
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});