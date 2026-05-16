const db = require("../config/database");

const getAllMovies = (callback) => {
  const query = "SELECT * FROM movies";
  db.query(query, callback);
};

const getMovieById = (id, callback) => {
  const query = "SELECT * FROM movies WHERE id = ?";
  db.query(query, [id], callback);
};

const addMovie = (data, callback) => {
  const query = `
    INSERT INTO movies (title, genre, year, rating)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    query,
    [data.title, data.genre, data.year, data.rating],
    callback
  );
};

const deleteMovie = (id, callback) => {
  const query = "DELETE FROM movies WHERE id = ?";

  db.query(query, [id], callback);
};

module.exports = {
  getAllMovies,
  getMovieById,
  addMovie,
  deleteMovie,
};