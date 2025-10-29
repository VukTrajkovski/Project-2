const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  name: String,
  imdbRating: String,
  plot: String,
  genre: String,
  hasWatched: Boolean
});

module.exports = mongoose.model('Movie', movieSchema);
