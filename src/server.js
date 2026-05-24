const express = require("express");
const cors = require("cors");

require("./config/database");

const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use(movieRoutes);

app.get("/", (req, res) => {
  res.send("Backend jalan 🔥");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});