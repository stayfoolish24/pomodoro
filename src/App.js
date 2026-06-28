import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Timer from "./pages/Timer";
import History from "./pages/History";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav
          style={{
            padding: "20px",
            backgroundColor: "#f0f0f0",
            display: "flex",
            gap: "20px",
          }}
        >
          <Link to="/">Timer</Link>
          <Link to="/history">History</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Timer />} />
            <Route path="/history" element={<History />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App;
