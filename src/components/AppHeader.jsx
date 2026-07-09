import React from "react";
import DarkModeToggle from "./DarkModeToggle";
import "./AppHeader.css";

export default function AppHeader() {
  return (
    <header className="app-header">
      <h1 className="app-title">My App</h1>
      <div className="header-actions">
        <DarkModeToggle />
        <div className="profile-icon" aria-label="User profile">
          👤
        </div>
      </div>
    </header>
  );
}
