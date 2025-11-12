// src/App.tsx

import React, { useState } from "react";
import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { useTodos } from "./hooks/useTodos";
import Home from "./pages/Home";
import Records from "./pages/Records";

const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTodos();
  const [currentPage, setCurrentPage] = useState("/");

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex justify-between items-center p-4">
        <Link to="/" onClick={() => setCurrentPage("/")}>
          <h1 className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
            SmartTodo.
          </h1>
        </Link>
        <nav className="flex items-center space-x-4">
          <Link
            to="/"
            onClick={() => setCurrentPage("/")}
            className={`text-lg font-medium transition-colors ${
              currentPage === "/"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300"
            }`}
          >
            Tasks
          </Link>
          <Link
            to="/records"
            onClick={() => setCurrentPage("/records")}
            className={`text-lg font-medium transition-colors ${
              currentPage === "/records"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300"
            }`}
          >
            Records
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-full text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {isDarkMode ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg> // Sun
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg> // Moon
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

// --- Main App Component ---
const App: React.FC = () => {
  const { isDarkMode } = useTodos();
  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
        <Header />
        <main className="pb-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/records" element={<Records />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
