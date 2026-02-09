
const User = require("../models/User")


// POST /api/users
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body); // ✅ now works

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createUser };
