import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "./AuthContext";
import { Movie, WatchlistItem } from "../types";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface WatchlistContextType {
  watchlist: WatchlistItem[];
  addToWatchlist: (movie: Movie) => Promise<void>;
  removeFromWatchlist: (movieId: number) => Promise<void>;
  isInWatchlist: (movieId: number) => boolean;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    if (!user) {
      setWatchlist([]);
      return;
    }

    const path = `users/${user.uid}/watchlist`;
    const q = query(collection(db, path), orderBy("addedAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: WatchlistItem[] = [];
      snapshot.forEach((doc) => {
        items.push(doc.data() as WatchlistItem);
      });
      setWatchlist(items);
    }, (error) => {
      console.error("Watchlist fetch error:", error);
    });

    return () => unsubscribe();
  }, [user]);

  const addToWatchlist = async (movie: Movie) => {
    if (!user) return;
    const path = `users/${user.uid}/watchlist/${movie.id}`;
    try {
      await setDoc(doc(db, path), {
        movieId: movie.id,
        title: movie.title || movie.name,
        posterPath: movie.poster_path,
        addedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Add to watchlist fail:", error);
    }
  };

  const removeFromWatchlist = async (movieId: number) => {
    if (!user) return;
    const path = `users/${user.uid}/watchlist/${movieId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (error) {
      console.error("Remove from watchlist fail:", error);
    }
  };

  const isInWatchlist = (movieId: number) => {
    return watchlist.some((item) => item.movieId === movieId);
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return context;
};
