import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "../types";
import { fetchMovies, getImageUrl } from "../services/api";
import { motion, AnimatePresence } from "motion/react";

interface MovieRowProps {
  title: string;
  fetchType: string;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, fetchType }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getMovies = async () => {
      try {
        const data = await fetchMovies(fetchType);
        setMovies(data.results);
      } catch (error) {
        console.error(`Row fetch fail: ${fetchType}`, error);
      }
    };
    getMovies();
  }, [fetchType]);

  const slide = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="movie-row-container group">
      <h2 className="mb-4 text-xl font-semibold text-gray-200">{title}</h2>
      
      <div className="relative group">
        <button
          onClick={() => slide("left")}
          className="absolute left-0 top-0 bottom-0 z-40 hidden w-12 items-center justify-center bg-black/50 opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100 md:flex"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide py-4 px-2"
          style={{ scrollbarWidth: "none" }}
        >
          {movies.map((movie) => (
            <motion.div
              key={movie.id}
              whileHover={{ scale: 1.1, zIndex: 50 }}
              className="relative aspect-video w-[160px] flex-shrink-0 cursor-pointer overflow-hidden rounded-sm bg-netflix-dark md:w-[240px]"
            >
              <img
                src={getImageUrl(movie.backdrop_path || movie.poster_path, "w500")}
                alt={movie.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-2 opacity-0 transition-opacity hover:opacity-100">
                <span className="text-xs font-bold truncate">{movie.title || movie.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={() => slide("right")}
          className="absolute right-0 top-0 bottom-0 z-40 hidden w-12 items-center justify-center bg-black/50 opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100 md:flex"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
