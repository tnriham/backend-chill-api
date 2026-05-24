const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const movieController = require("../controllers/movieController");
const userController = require("../controllers/userController");
const upload = require("../services/uploadService");


router.get("/movies", authMiddleware.verifyToken, movieController.getMovies);
router.get("/movie", authMiddleware.verifyToken, movieController.getMovies);
router.get("/movies/:id", movieController.getMovieDetail);
router.post("/movie", movieController.createMovie);
router.delete("/movie/:id", movieController.deleteMovieById);
router.get("/movie/:id", movieController.getMovieById);
router.post("/register", userController.register);
router.post("/login", userController.login);
router.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    res.status(200).json({
      message: "Upload berhasil",
      file: req.file,
    });
  }
);

module.exports = router;