const db = require("../config/database");

const createUser = (data, callback) => {
  const query = `
    INSERT INTO users 
    (fullname, username, email, password) 
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      data.fullname,
      data.username,
      data.email,
      data.password,
    ],
    callback
  );
};

const getUserByEmail = (email, callback) => {
  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], callback);
};

module.exports = {
  createUser,
  getUserByEmail,
};