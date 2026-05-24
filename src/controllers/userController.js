const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userService = require("../services/userService");

const register = async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      fullname,
      username,
      email,
      password: hashedPassword,
    };

    userService.createUser(newUser, (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Register gagal",
          error: err,
        });
      }

      res.status(201).json({
        message: "Register berhasil",
      });
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
      error,
    });
  }
};

const login = (req, res) => {
  const { email, password } = req.body;

  userService.getUserByEmail(email, async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Server error",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Email tidak ditemukan",
      });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "Login berhasil",
      token,
    });
  });
};

module.exports = {
  register,
  login,
};

