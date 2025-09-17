import React from "react";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dynamic Dashboard</h1>
        <p>Build widgets from JSON, add/remove widgets, and search globally.</p>
      </header>

      <main>
        <Dashboard />
      </main>
    </div>
  );
}