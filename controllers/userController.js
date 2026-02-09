exports.loginUser = (req, res) => {
  res.status(200).json({
    success: true,
    message: "User login working"
  });
};
