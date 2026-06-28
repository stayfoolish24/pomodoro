import React, { useState, useEffect } from "react";

const API_URL = "pomodoro-production-39f7.up.railway.app";

export default function History() {
  const [sessions, setSessions] = useState([]);
  const [filterRange, setFilterRange] = useState("all");

  useEffect(() => {
    fetchSessions();
  }, [filterRange]);

  const fetchSessions = async () => {
    const res = await fetch(`${API_URL}/sessions?range=${filterRange}`);
    setSessions(await res.json());
  };

  const deleteSession = async (id) => {
    await fetch(`${API_URL}/sessions/${id}`, { method: "DELETE" });
    fetchSessions();
  };

  return (
    <div>
      <h2>Session History</h2>
      <select
        value={filterRange}
        onChange={(e) => setFilterRange(e.target.value)}
      >
        <option value="all">All Time</option>
        <option value="week">This Week</option>
        <option value="month">This Month</option>
      </select>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {sessions.map((s) => (
          <li
            key={s.id}
            style={{
              padding: "10px",
              borderBottom: "1px solid #ccc",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>
              {s.subject_name} ({s.duration} min) -{" "}
              {new Date(s.created_at).toLocaleString()}
            </span>
            <button onClick={() => deleteSession(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
