import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_API_KEY = process.env.TMDB_API_KEY;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for TMDB data proxy
  app.get("/api/movies/:type", async (req, res) => {
    const { type } = req.params;
    const { genre, query, page = 1 } = req.query;

    if (!TMDB_API_KEY || TMDB_API_KEY === "MY_TMDB_API_KEY") {
      return res.status(500).json({ error: "TMDB API Key missing. Please provide it in the secrets panel." });
    }

    try {
      let endpoint = "";
      let params: any = {
        api_key: TMDB_API_KEY,
        language: "en-US",
        page,
        include_adult: false,
      };

      switch (type) {
        case "trending":
          endpoint = "/trending/all/week";
          break;
        case "top-rated":
          endpoint = "/movie/top_rated";
          break;
        case "popular":
          endpoint = "/movie/popular";
          break;
        case "upcoming":
          endpoint = "/movie/upcoming";
          break;
        case "discover":
          endpoint = "/discover/movie";
          if (genre) params.with_genres = genre;
          break;
        case "search":
          endpoint = "/search/movie";
          params.query = query;
          break;
        case "detail":
          // For detail, we expect movieId in query
          const movieId = req.query.movieId;
          endpoint = `/movie/${movieId}`;
          params.append_to_response = "videos,credits,recommendations";
          break;
        default:
          return res.status(404).json({ error: "Invalid movie fetch type" });
      }

      const response = await axios.get(`${TMDB_BASE_URL}${endpoint}`, { params });
      res.json(response.data);
    } catch (error: any) {
      console.error("TMDB Proxy Error:", error.message);
      res.status(error.response?.status || 500).json({ error: "Failed to fetch from TMDB" });
    }
  });

  // Genres endpoint
  app.get("/api/genres", async (req, res) => {
    try {
      const response = await axios.get(`${TMDB_BASE_URL}/genre/movie/list`, {
        params: { api_key: TMDB_API_KEY, language: "en-US" },
      });
      res.json(response.data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch genres" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
