import React, { useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const Dashboard = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  
  const fetchMovies = async () => {
    if (!query) return;
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
    );
    const data = await res.json();
    setMovies(data.results || []);
    console.log(data.results);
  };

 
  const fetchTrailer = async (movieId) => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
    );
    const data = await res.json();
    const trailer = data.results.find((vid) => vid.type === "Trailer");
    if (trailer) {
      setTrailerUrl(`https://www.youtube.com/embed/${trailer.key}`);
    } else {
      setTrailerUrl("");
      alert("Trailer not available 🚫");
    }
  };

  return (
    <div className="px-6 py-8">
      {/* Search */}
      <div className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-1/2 p-2 border rounded-lg text-black"
        />
        <button
          onClick={fetchMovies}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Movie Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 text-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:scale-105 transition"
            onClick={() => fetchTrailer(movie.id)}
          >
            <img
              src={`${IMAGE_BASE}${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-72 object-cover"
            />
            <div className="p-3">
              <h2 className="text-lg font-semibold">{movie.title}</h2>
              <p className="text-sm text-gray-400">
                {movie.release_date?.slice(0, 4)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Trailer Modal */}
      {trailerUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="relative w-[80%] h-[80%]">
            <iframe
              width="100%"
              height="100%"
              src={trailerUrl}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            ></iframe>
            <button
              onClick={() => setTrailerUrl("")}
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg"
            >
              Close ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
