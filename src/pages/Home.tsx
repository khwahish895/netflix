import React from "react";
import Banner from "../components/Banner";
import MovieRow from "../components/MovieRow";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div className="relative bg-netflix-black pb-20">
      <Navbar />
      <Banner />
      
      <div className="-mt-32 relative z-10 space-y-8 md:space-y-12">
        <MovieRow title="Trending Now" fetchType="trending" />
        <MovieRow title="Popular" fetchType="popular" />
        <MovieRow title="Top Rated" fetchType="top-rated" />
        <MovieRow title="Upcoming" fetchType="upcoming" />
      </div>
      
      <footer className="mt-20 px-4 md:px-12 py-8 text-center text-gray-500 text-sm">
        <p>&copy; 2026 Netflix Clone - built for demonstration.</p>
        <p className="mt-2">This site is not actually Netflix. It uses TMDB API for movie data.</p>
      </footer>
    </div>
  );
};

export default Home;
