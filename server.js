

// Load environment variables
const dotenv = require('dotenv');
dotenv.config();

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

// Import models
const User = require('./models/user');
const Movie = require('./models/Movie');

// Initialize Express app
const app = express();

// Middleware setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// -------------------- ROUTES --------------------

// Home & Info
app.get('/', (req, res) => res.render('index'));


// ✅ Show all movies
app.get('/movies', async (req, res) => {
  const movies = await Movie.find().sort({ name: 1 });
  res.render('movies', { movies });
});

// ✅ Add a new movie
app.post('/add-movie', async (req, res) => {
  const { name, imdbRating, plot, genre } = req.body;
  const movie = new Movie({ name, imdbRating, plot, genre, hasWatched: false });
  await movie.save();
  res.redirect('/movies');
});

// ✅ Toggle watched/unwatched
app.post('/movies/:id/toggle', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).send('Movie not found');

    movie.hasWatched = !movie.hasWatched;
    await movie.save();

    res.redirect('/movies');
  } catch (err) {
    console.error('Error toggling watched:', err);
    res.status(500).send('Server error');
  }
});

// ✅ Delete a movie
app.post('/movies/:id/delete', async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect('/movies');
  } catch (err) {
    console.error('Error deleting movie:', err);
    res.status(500).send('Server error');
  }
});

// -------------------- AUTH ROUTES --------------------

app.get('/signup', (req, res) => res.render('signup'));
app.get('/signin', (req, res) => res.render('signin'));

app.post('/signup', async (req, res) => {
  const { name, password } = req.body;

  const existingUser = await User.findOne({ name });
  if (existingUser) return res.send('User already exists. Please sign in.');

  const newUser = new User({ name, password, movies: [] });
  await newUser.save();

  res.redirect('/movies');
});

app.post('/signin', async (req, res) => {
  const { name, password } = req.body;
  const user = await User.findOne({ name, password });
  if (!user) return res.send('Invalid credentials');
  res.redirect('/movies');
});

// -------------------- DATABASE CONNECTION --------------------

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/moviewatchlist')
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));
