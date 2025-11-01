const API_KEY = "2db58806"; // 🔑 your OMDb API key
const BASE_URL = "https://www.omdbapi.com/";

const moviesGrid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let currentPage = 1;
let currentQuery = "";
let totalResults = 0;

// 🔹 Fetch movies by search query
async function fetchMovies(query, page = 1) {
  try {
    const res = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(
        query
      )}&type=movie&page=${page}`
    );
    const data = await res.json();

    if (data.Response === "False") {
      console.warn("OMDb error:", data.Error);
      if (page === 1)
        moviesGrid.innerHTML = `<p class="col-span-full text-center text-red-400">${data.Error}</p>`;
      loadMoreBtn.classList.add("hidden");
      return [];
    }

    totalResults = parseInt(data.totalResults) || 0;
    return data.Search || [];
  } catch (error) {
    console.error("Fetch error:", error);
    moviesGrid.innerHTML = `<p class="col-span-full text-center text-red-400">Something went wrong. Try again later.</p>`;
    return [];
  }
}

// 🔹 Render a single movie card
function renderMovieCard(movie) {
  return `
    <div class="movie-card transition transform hover:scale-105 hover:shadow-lg rounded-lg overflow-hidden bg-gray-800">
      <a href="movie.html?id=${movie.imdbID}">
        <img 
          src="${movie.Poster !== "N/A" ? movie.Poster : "img/no-image.png"}" 
          alt="${movie.Title}" 
          class="w-full h-80 object-cover"
        />
        <div class="p-3 text-center">
          <h3 class="text-lg font-semibold text-white truncate">${
            movie.Title
          }</h3>
          <p class="text-gray-400">${movie.Year}</p>
        </div>
      </a>
    </div>
  `;
}

// 🔹 Search movies
async function searchMovies(query) {
  if (!query) return;
  currentQuery = query;
  currentPage = 1;

  moviesGrid.innerHTML = `<p class="col-span-full text-center text-gray-400">Loading...</p>`;
  const movies = await fetchMovies(query, currentPage);

  if (movies.length) {
    moviesGrid.innerHTML = movies.map(renderMovieCard).join("");
    loadMoreBtn.classList.toggle("hidden", totalResults <= 10);
  } else {
    moviesGrid.innerHTML = `<p class="col-span-full text-center text-gray-400">No movies found.</p>`;
    loadMoreBtn.classList.add("hidden");
  }
}

// 🔹 Load more results
async function loadMoreMovies() {
  currentPage++;
  const movies = await fetchMovies(currentQuery, currentPage);
  if (!movies.length) {
    loadMoreBtn.classList.add("hidden");
    return;
  }

  moviesGrid.insertAdjacentHTML(
    "beforeend",
    movies.map(renderMovieCard).join("")
  );

  const totalLoaded = currentPage * 10;
  if (totalLoaded >= totalResults) {
    loadMoreBtn.classList.add("hidden");
  }
}

// 🔹 Default popular movies on page load
window.addEventListener("DOMContentLoaded", async () => {
  const defaultQuery = "Avengers";
  await searchMovies(defaultQuery);
});

// 🔹 Event listeners
searchBtn.addEventListener("click", () =>
  searchMovies(searchInput.value.trim())
);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchMovies(searchInput.value.trim());
});

loadMoreBtn.addEventListener("click", loadMoreMovies);
