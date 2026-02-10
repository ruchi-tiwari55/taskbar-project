const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");

// routes
const userRoutes = require("./Routes/userRoutes");
const taskRoutes = require("./Routes/taskRoutes");
const authRoutes = require("./Routes/authRoutes");
const adminLogout = require("./Routes/adminlogout");
const { authMiddleware } = require("./middleware/authMiddleware");




dotenv.config();

// ✅ 1️⃣ app FIRST
const app = express();

// ✅ 2️⃣ middlewares
app.use(express.json());
app.use(cookieParser());
///
///
app.get(
  "/api/admin/dashboard",
  authMiddleware,
  (req, res) => {
    res.json({ message: "Admin dashboard data" });
  }
);

// ✅ Session middleware
app.use(session({
  secret: "mySecretKey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 // 1 hour
  }
}));

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

// ✅ 3️⃣ routes (AFTER app is created)
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/auth", adminLogout);

// ✅ 4️⃣ test route (optional but recommended)
app.get("/test", (req, res) => {
  res.send("🔥 Server is running");
});

// ✅ 5️⃣ DB + server start
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () =>
      console.log("Server running on port 5000")
    );
  })
  .catch((err) => console.log(err));
