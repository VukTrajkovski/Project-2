- Movie Watchlist Web App

A simple movie watchlist website where users can sign up, log in, and keep track of movies they’ve watched or plan to watch.

-Features

User Authentication

Users can sign up for an account and log in securely.

Movie Management

Add, view, and manage your personalized movie list.

Each movie includes details like name, IMDb rating, plot, genre, and watch status.

Responsive Layout

User-friendly interface with a clean and minimal design.

Watchlist Filtering

Use the drop-down list to filter movies (e.g., watched/unwatched).

- Data Structure
- User Schema
UserSchema {
  name: String,
  password: String,
  movies: [MoviesSchema]
}

- Movies Schema
MoviesSchema {
  name: String,
  imdbRating: String,
  plot: String,
  genre: String,
  hasWatched: Boolean
}

-Pages Overview
- First Page

Welcome Message: “Welcome to your Movie Watchlist”

Buttons:

Sign In — Redirects to the login page.

Sign Up — Redirects to the registration page.

About — Displays app information.

- Movies Page

Drop-down List: Filter movies by category (e.g., watched/unwatched, genre, rating).

Movies Panel: Displays a list of all movies in the user’s watchlist.

Movie Content Panel: Shows details (plot, rating, genre) for the selected movie.

- User Instructions

Sign Up:

Go to the homepage and click “Sign Up”.

Enter your username and password to create an account.

Sign In:
After registering, click “Sign In” and log in using your credentials.

Add Movies:
Once logged in, use the Movies section to add new movies.
Fill in the details (name, IMDb rating, plot, genre).
Optionally, mark if you’ve already watched it.

View Movies:
Your movies will appear in the Movies panel.
Select a movie to view its full details on the right.

Filter Movies:
Use the Drop-down List to filter movies based on different criteria (e.g., watched status).



- Technologies (example)

Frontend: HTML, CSS, JavaScript 

Backend: Node.js / Express.js

Database: MongoDB (with Mongoose)

Authentication: bcrypt / JWT!


-authorization

-the user will not be able to access the second page if the did not previosly sign in




[alt text](<../../../../Desktop/Screenshot 2025-10-24 at 13.06.35.png>)

