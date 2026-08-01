const authService = require("../services/authService");

const rbacMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    const username = req.cookies.username;
    const user = authService.getUserByUsername(username);

    if (!user) {
      return res.redirect("/login");
    }

    req.user = user;

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).render("403", { user });
    }

    next();
  };
};

module.exports = rbacMiddleware;
