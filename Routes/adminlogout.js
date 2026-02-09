const express = require("express");
const router = express.Router();

const { adminLogout } = require("../controllers/authController");

console.log("adminLogout =>", adminLogout); // 🧪 test

router.post("/logout", adminLogout);

module.exports = router;
