const authService = require("../services/authService");

const renderDashboard = (req, res) => {
  const username = req.cookies.username;
  const user = authService.getUserByUsername(username);

  if (!user) {
    return res.redirect("/login");
  }

  if (user.role === "admin") {
    const allUsers = authService.getAllUsersSafe();
    return res.render("dashboard-admin", { user, allUsers });
  }

  return res.render("dashboard-user", { user });
};

const renderManageUsers = (req, res) => {
  const allUsers = authService.getAllUsersSafe();
  res.render("manage-users", { user: req.user, allUsers });
};

module.exports = {
  renderDashboard,
  renderManageUsers,
};
