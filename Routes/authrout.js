const auth = require("./middleware/auth");

app.get("/api/admin/dashboard", auth, (req, res) => {
  res.json({ secret: "This is admin data" });
});
