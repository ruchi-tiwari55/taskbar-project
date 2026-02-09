const express = require("express");
const router = express.Router();

// 👇 yahan controller ka naam dhyaan se
const { loginUser } = require("../controllers/userController");

console.log("loginUser =>", loginUser); // 🧪 test line

router.post("/login", loginUser);

module.exports = router;
