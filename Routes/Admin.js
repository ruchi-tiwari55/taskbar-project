// routes/userRoutes.js
const express = require("express");
const router = express.Router();

// Import controller (relative path correct)
const { createUser } = require("../controllers/adminController");

// POST route to create a new user
router.post("/users", createUser);

module.exports = router;
