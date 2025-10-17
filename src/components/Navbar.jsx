// src/components/Navbar.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { FaSun, FaMoon } from "react-icons/fa";

const Navbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex justify-between items-center p-4 bg-pink-100 dark:bg-gray-900 shadow-md">
      <h1 className="font-extrabold text-2xl text-pink-600 dark:text-pink-400">
        🌸 Week3App
      </h1>
      <div className="flex items-center space-x-4">
        <Link
          to="/"
          className="text-gray-800 dark:text-gray-200 hover:text-pink-500 transition"
        >
          Home
        </Link>
        <Link
          to="/tasks"
          className="text-gray-800 dark:text-gray-200 hover:text-pink-500 transition"
        >
          Tasks
        </Link>
        <Link
          to="/api"
          className="text-gray-800 dark:text-gray-200 hover:text-pink-500 transition"
        >
          API Data
        </Link>

        {/* Theme toggle button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-pink-200 dark:bg-gray-700 text-pink-600 dark:text-yellow-400 hover:scale-110 transition-transform"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
