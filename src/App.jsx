import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import AppHeader from "./components/AppHeader";
import "./index.css";

export default function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <AppHeader />
        <main style={{ padding: "24px" }}>
          <h2>Welcome to the App</h2>
          <p>Click the toggle in the header to switch between light and dark mode.</p>
        </main>
      </div>
    </ThemeProvider>
  );
}
