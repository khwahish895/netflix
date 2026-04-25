import React, { useState, useEffect } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { Movie } from "../types";
import { fetchMovies, getImageUrl } from "../services/api";
import Navbar from "../components/Navbar";
import { motion } from "motion/react";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const search = async () => {
      if (debouncedQuery.trim()) {
        try {
          const data = await fetchMovies("search", { query: debouncedQuery });
          setResults(data.results);
        } catch (error) {
          console.error("Search failed", error);
        }
      } else {
        setResults([]);
      }
    };
    search();
  }, [debouncedQuery]);

  return (
    <div className="min-h-screen bg-netflix-black pb-20">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-12">
        <div className="flex items-center gap-4 border-b border-gray-600 pb-2 mb-8">
          <SearchIcon className="h-6 w-6 text-gray-400" />
          <input
            type="text"
            placeholder="Search for movies, TV shows..."
            className="flex-1 bg-transparent text-xl outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X className="h-6 w-6 text-gray-400 hover:text-white" />
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {results.map((movie) => (
              <motion.div
                key={movie.id}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-[2/3] cursor-pointer overflow-hidden rounded bg-netflix-dark"
              >
                <img
                  src={getImageUrl(movie.poster_path, "w500")}
                  alt={movie.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-end p-2">
                   <p className="text-xs font-bold truncate">{movie.title || movie.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : debouncedQuery ? (
          <div className="text-center py-20">
            <p className="text-gray-400">No results found for "{debouncedQuery}"</p>
          </div>
        ) : (
           <div className="text-center py-20">
            <p className="text-gray-400 text-lg italic">Explore something new...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
