import { useState } from "react";
import "./App.css";

const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: "Sci-Fi",
    emoji: "🌀",
    description:
      "A skilled thief enters people's dreams to steal and plant ideas.",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genre: "Sci-Fi",
    emoji: "🚀",
    description:
      "Explorers travel through space searching for a new home for humanity.",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: "Action",
    emoji: "🦇",
    description:
      "A hero faces a dangerous criminal who challenges the city.",
  },
  {
    id: 4,
    title: "Avatar",
    year: 2009,
    rating: 7.9,
    genre: "Adventure",
    emoji: "🌌",
    description:
      "A marine becomes part of an extraordinary world on another planet.",
  },
  {
    id: 5,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: "Action",
    emoji: "💊",
    description:
      "A computer programmer discovers that reality is not what it seems.",
  },
  {
    id: 6,
    title: "Titanic",
    year: 1997,
    rating: 7.9,
    genre: "Romance",
    emoji: "🚢",
    description:
      "Two young people meet aboard a famous ocean liner and fall in love.",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="hero">
        <h1>🎬 MovieFinder</h1>
        <p>Discover your next favorite movie.</p>
      </header>

      <main>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={() => setSearch(search.trim())}>
            🔍 Search
          </button>
        </div>

        {search && (
          <p className="result-text">
            Showing results for <strong>"{search}"</strong>
          </p>
        )}

        {filteredMovies.length === 0 ? (
          <div className="no-results">
            <div>🎞️</div>
            <h2>No movies found</h2>
            <p>Try searching for another movie.</p>
          </div>
        ) : (
          <section className="movie-grid">
            {filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <div className="poster">
                  {movie.emoji}
                </div>

                <div className="movie-content">
                  <h2>{movie.title}</h2>

                  <div className="movie-info">
                    <span>📅 {movie.year}</span>
                    <span>⭐ {movie.rating}</span>
                  </div>

                  <span className="genre">
                    {movie.genre}
                  </span>

                  <p>{movie.description}</p>

                  <button
                    className="details-btn"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {selectedMovie && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedMovie(null)}
            >
              ✕
            </button>

            <div className="modal-poster">
              {selectedMovie.emoji}
            </div>

            <h2>{selectedMovie.title}</h2>

            <p className="modal-meta">
              {selectedMovie.year} • {selectedMovie.genre} • ⭐{" "}
              {selectedMovie.rating}
            </p>

            <p>{selectedMovie.description}</p>
          </div>
        </div>
      )}

      <footer>
        <p>MovieFinder • Built with React 🎬</p>
      </footer>
    </div>
  );
}

export default App;