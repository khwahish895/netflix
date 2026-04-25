import React, { useEffect, useState } from "react";
import { Play, Info } from "lucide-react";
import { Movie } from "../types";
import { fetchMovies, getImageUrl } from "../services/api";

const Banner = () => {
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const getHeroMovie = async () => {
      try {
        const data = await fetchMovies("trending");
        const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
        setMovie(randomMovie);
      } catch (error) {
        console.error("Banner fetch failed", error);
      }
    };
    getHeroMovie();
  }, []);

  if (!movie) return <div className="h-[80vh] w-full bg-netflix-dark animate-pulse" />;

  return (
    <div
      className="hero-banner"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%), url(${getImageUrl(movie.backdrop_path)})`,
        backgroundSize: "cover",
      }}
    >
      <div className="z-10 max-w-2xl">
        <h1 className="mb-4 text-3xl font-black md:text-6xl uppercase tracking-tighter">
          {movie.title || movie.name}
        </h1>
        <p className="mb-6 line-clamp-3 text-sm md:text-lg text-gray-200">
          {movie.overview}
        </p>
        <div className="flex gap-4">
          <button className="btn-primary hover:scale-105 transform transition duration-200">
            <Play className="h-5 w-5 fill-black" />
            Play
          </button>
          <button className="btn-secondary hover:scale-105 transform transition duration-200">
            <Info className="h-5 w-5" />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
