const users = require("../data/users");

const loginUser = (username, password) => {
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  return user || null;
};

const getUserByUsername = (username) => {
  return users.find((u) => u.username === username) || null;
};

const getAllUsersSafe = () => {
  return users.map(({ password, ...safeUser }) => safeUser);
};

module.exports = { loginUser, getUserByUsername, getAllUsersSafe };
