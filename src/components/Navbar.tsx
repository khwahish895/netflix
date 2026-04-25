import React, { useEffect, useState } from "react";
import { Search, Bell, User, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full px-4 py-4 transition-all duration-300 md:px-12",
        isScrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix"
              className="h-6 w-auto cursor-pointer object-contain md:h-8"
            />
          </Link>
          <ul className="hidden gap-4 text-sm font-medium md:flex">
            <li className="cursor-pointer hover:text-gray-300">Home</li>
            <li className="cursor-pointer hover:text-gray-300">TV Shows</li>
            <li className="cursor-pointer hover:text-gray-300">Movies</li>
            <li className="cursor-pointer hover:text-gray-300">New & Popular</li>
            <li className="cursor-pointer hover:text-gray-300">My List</li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/search")} className="p-1 hover:text-gray-300">
            <Search className="h-5 w-5" />
          </button>
          <button className="hidden p-1 hover:text-gray-300 md:block">
            <Bell className="h-5 w-5" />
          </button>
          <div className="relative group">
            <div className="h-8 w-8 cursor-pointer overflow-hidden rounded bg-netflix-red flex items-center justify-center">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <User className="h-5 w-5 text-white" />
              )}
            </div>
            
            <div className="absolute right-0 top-full mt-2 hidden w-48 rounded bg-black/90 p-2 shadow-xl group-hover:block border border-white/10">
              <div className="px-4 py-2 text-sm border-bottom border-white/10 mb-2">
                <p className="font-bold truncate">{user?.displayName || "User"}</p>
                <p className="text-gray-400 text-xs truncate">{user?.email}</p>
              </div>
              <button 
                onClick={logout}
                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-white hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
