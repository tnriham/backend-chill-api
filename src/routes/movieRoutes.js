const express = require("express");
const router = express.Router();

const movieController = require("../controllers/movieController");

router.get("/movies", movieController.getMovies);
router.get("/movies/:id", movieController.getMovieDetail);
router.post("/movie", movieController.createMovie);
router.delete("/movie/:id", movieController.deleteMovieById);
router.get("/movie/:id", movieController.getMovieById);

module.exports = router;