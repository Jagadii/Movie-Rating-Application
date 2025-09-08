const movies = [
      {
        id: 1,
        title: "Peddi",
        description: " Action And Sport directed by Buchi Babu Sana.",
        poster: "https://teluguchitraalu.com/wp-content/uploads/2025/04/IMG-20250407-WA0016-scaled.jpg"
      },
      {
        id: 2,
        title: "They Call Him OG",
        description: " Action And Thriller directed by Sujeeth.",
        poster: "https://www.deccanchronicle.com/h-upload/2025/07/11/1937036-pawan-kalyan.webp"
      },
      {
        id: 3,
        title: "Salaar",
        description: "Action And Thriller directed by Prashant Neel.",
        poster: "https://www.hindustantimes.com/ht-img/img/2023/12/22/original/Salaar_stills_2_1703240448701.jpg"
      }
    ];

const movieList = document.getElementById("movieList");
const savedRatings = JSON.parse(localStorage.getItem("ratings")) || {};

// Function to render movies
function renderMovies() {
  movieList.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      
      <h2>${movie.title}</h2>
      <p>${movie.description}</p>
      <div class="stars" id="stars-${movie.id}">
        ${[1,2,3,4,5].map(star => `
          <span data-movie="${movie.id}" data-value="${star}">&#9733;</span>
        `).join("")}
      </div>
      <p id="rating-${movie.id}">Your Rating: ${savedRatings[movie.id] || "Not rated yet"}</p>
    `;
    movieList.appendChild(card);

    // Highlight saved rating
    if (savedRatings[movie.id]) {
      highlightStars(movie.id, savedRatings[movie.id]);
    }
  });
}

// Highlight selected stars
function highlightStars(movieId, value) {
  const stars = document.querySelectorAll(`#stars-${movieId} span`);
  stars.forEach(star => {
    star.classList.toggle("active", star.dataset.value <= value);
  });
}

// Reset all ratings
document.getElementById("resetBtn").addEventListener("click", () => {
  localStorage.removeItem("ratings"); // clear saved ratings
  Object.keys(savedRatings).forEach(key => delete savedRatings[key]); // clear current object
  renderMovies(); // re-render with fresh stars
});


// Handle rating click
document.addEventListener("click", (e) => {
  if (e.target.tagName === "SPAN" && e.target.parentElement.classList.contains("stars")) {
    const movieId = e.target.dataset.movie;
    const value = e.target.dataset.value;
    savedRatings[movieId] = value;
    localStorage.setItem("ratings", JSON.stringify(savedRatings));
    highlightStars(movieId, value);
    document.getElementById(`rating-${movieId}`).textContent = `Your Rating: ${value}`;
  }
});

renderMovies();
