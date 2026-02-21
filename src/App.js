import React, { useState, useEffect } from "react";
import "./App.css";

import Login from "./components/Login";

import Dashboard from "./pages/Dashboard";
import HistoryPage from "./pages/HistoryPage";
import AnalyticsPage from "./pages/AnalyticsPage";


import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {

  const [user, setUser] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(savedUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser("");
  };

  // LOGIN PAGE
  if (!user) {
    return (
      <div className="app-container">
        <div className="main-card">
          <Login setUser={setUser} />
        </div>
      </div>
    );
  }

  // MAIN APP WITH ROUTES
  return (
    <BrowserRouter>

      <div className="app-container">
        <div className="main-card">

          <h2>Welcome {user}</h2>

          <button className="mood-btn" onClick={logout}>
            Logout
          </button>

          <br /><br />

          {/* NAVIGATION */}
          <Link to="/" className="music-link">Dashboard</Link>
          <br />
          <Link to="/history" className="music-link">View History</Link>
          <Link to="/analytics" className="music-link">
  Mood Analytics
</Link>


          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Routes>

        </div>
      </div>

    </BrowserRouter>
  );
}

export default App;
