const API_KEY = "2db58806"; // your key
const BASE_URL = "https://www.omdbapi.com/";

const movieDetailContainer = document.getElementById("movieDetail");

// extract movie ID from URL
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

// fetch details
async function fetchMovieDetail(id) {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  const data = await res.json();
  displayMovieDetail(data);
}

function displayMovieDetail(movie) {
  movieDetailContainer.innerHTML = `
    <div class="detail-card">
      <img src="${movie.Poster}" alt="${movie.Title}" class="poster" />
      <div class="info">
        <h1>${movie.Title}</h1>
        <p><b>Year:</b> ${movie.Year}</p>
        <p><b>Genre:</b> ${movie.Genre}</p>
        <p><b>Director:</b> ${movie.Director}</p>
        <p><b>Actors:</b> ${movie.Actors}</p>
        <p><b>IMDb Rating:</b> ${movie.imdbRating}</p>
        <p><b>Plot:</b> ${movie.Plot}</p>
        <button onclick="window.history.back()">⬅ Back</button>
      </div>
    </div>
  `;
}

if (movieId) {
  fetchMovieDetail(movieId);
}
