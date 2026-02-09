const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const session = require("express-session");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// routes
const userRoutes = require("./Routes/userRoutes");
const taskRoutes = require("./Routes/taskRoutes");
const authRoutes = require("./Routes/authRoutes");
const adminLogout = require("./Routes/adminlogout");
const { authMiddleware } = require("./middleware/authMiddleware");

dotenv.config();

// ✅ FIRST create app
const app = express();

// ✅ THEN use middlewares
app.use(express.json());
app.use(cookieParser());

// session
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
  })
);

// cors
const allowedOrigins = ["http://localhost:3000", "http://localhost:3001"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// routes
app.use("/api/auth", authRoutes);
app.use("/api/auth", adminLogout);
app.use("/api/user", userRoutes);
app.use("/api/tasks", taskRoutes);

// protected route
app.get("/api/admin/dashboard", authMiddleware, (req, res) => {
  res.json({ secret: "admin data" });
});

// db + server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log(err));
