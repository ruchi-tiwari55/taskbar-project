exports.loginUser = (req, res) => {
  res.json({
    success: true,
    message: "Admin login working",
  });
};
exports.adminLogout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
  });

  return res.status(200).json({
    success: true,
    message: "Admin logout successful",
  });
};

