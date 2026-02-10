const express = require("express");
const router = express.Router();

const {
  registerUser, getAllUsers,
  loginUser,
  logoutUser,   // ✅ import logout
} = require("../controllers/userController");

router.post("/register", registerUser);// routes/userRoutes.js
// all get register user
router.get("/register", getAllUsers);


router.post("/login", loginUser);
router.post("/logout", logoutUser); // ✅ ADD THIS

module.exports = router;
