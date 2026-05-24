const movieService = require("../services/movieService");

const getMovieDetail = (req, res) => {
  const { id } = req.params;

  movieService.getMovieById(id, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Error ambil detail movie",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Movie tidak ditemukan",
      });
    }

    res.status(200).json(results[0]);
  });
};

const getMovies = (req, res) => {
  movieService.getAllMovies(req.query, (err, results) => {
    if (err) {
      res.status(500).json({
        message: "Error ambil data",
      });
    } else {
      res.status(200).json(results);
    }
  });
};

const createMovie = (req, res) => {
  const data = req.body;

  movieService.addMovie(data, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal tambah movie",
      });
    }

    res.status(201).json({
      message: "Movie berhasil ditambahkan",
      data,
    });
  });
};

const deleteMovieById = (req, res) => {
  const { id } = req.params;

  movieService.deleteMovie(id, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal hapus movie",
      });
    }

    res.status(200).json({
      message: "Movie berhasil dihapus",
      id,
    });
  });
};

const getMovieById = (req, res) => {
  const { id } = req.params;

  movieService.getMovieById(id, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Error ambil movie",
      });
    }

    res.status(200).json(results[0]);
  });
};

module.exports = {
  getMovies,
  getMovieDetail,
  createMovie,
  deleteMovieById,
  getMovieById,
};