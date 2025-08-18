"use client";
import { useState, useEffect, ReactNode } from "react";

export default function RootLayoutClient({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") setDarkMode(true);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("theme", !darkMode ? "dark" : "light");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 px-3 py-2 bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded z-50"
      >
        Toggle Theme
      </button>
      {children}
    </div>
  );
}
