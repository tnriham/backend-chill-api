const db = require("../config/database");

const getAllMovies = (queryParams, callback) => {
  const { genre, search, sortBy, order } = queryParams;

  let query = "SELECT * FROM movies";
  const values = [];
  const conditions = [];

  // FILTER GENRE
  if (genre) {
    conditions.push("genre = ?");
    values.push(genre);
  }

  // SEARCH TITLE
  if (search) {
    conditions.push("title LIKE ?");
    values.push(`%${search}%`);
  }

  // WHERE
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  // SORT
  if (sortBy) {
    const allowedSort = ["title", "genre", "year", "rating"];
    const sortOrder = order === "desc" ? "DESC" : "ASC";

    if (allowedSort.includes(sortBy)) {
      query += ` ORDER BY ${sortBy} ${sortOrder}`;
    }
  }

  db.query(query, values, callback);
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