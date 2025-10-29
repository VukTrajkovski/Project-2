const mongoose = require('mongoose');
const Movie = require('./Movie');

const userSchema = new mongoose.Schema({
  name: String,
  password: String,
  movies: [Movie.schema]
});

module.exports = mongoose.model('User', userSchema);
