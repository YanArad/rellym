import React from "react";
import { useTheme } from "../context/ThemeContext";
import "./DarkModeToggle.css";

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="dark-mode-toggle"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle Dark Mode"
      type="button"
    >
      <span className="toggle-icon">
        {theme === "light" ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
