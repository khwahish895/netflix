import axios from "axios";

export const fetchMovies = async (type: string, params: any = {}) => {
  try {
    const response = await axios.get(`/api/movies/${type}`, { params });
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    throw error;
  }
};

export const fetchGenres = async () => {
  try {
    const response = await axios.get("/api/genres");
    return response.data.genres;
  } catch (error) {
    console.error("Error fetching genres:", error);
    throw error;
  }
};

export const getImageUrl = (path: string, size: string = "original") => {
  if (!path) return "https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=2070&auto=format&fit=crop";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
