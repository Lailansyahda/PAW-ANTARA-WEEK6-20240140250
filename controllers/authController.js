const authService = require("../services/authService");

const renderLogin = (req, res) => {
  res.render("login", { error: null });
};

const handleLogin = (req, res) => {
  const { username, password } = req.body;
  const user = authService.loginUser(username, password);

  if (user) {
    res.cookie("auth_token", "akhjwuawiuf", { httpOnly: true });
    res.cookie("username", user.username, { httpOnly: true });
    res.redirect("/dashboard");
  } else {
    res.render("login", { error: "Username atau password salah!" });
  }
};

const logout = (req, res) => {
  res.clearCookie("auth_token");
  res.clearCookie("username");
  res.redirect("/login");
};

module.exports = {
  renderLogin,
  handleLogin,
  logout,
};
