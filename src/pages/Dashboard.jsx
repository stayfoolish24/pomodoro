import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const API_URL = "pomodoro-production-39f7.up.railway.app";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch(`${API_URL}/stats`);
      setStats(await res.json());
    };
    fetchStats();
  }, []);

  if (!stats) return <div>Loading...</div>;

  // Recharts를 위한 주간 데이터 포맷팅
  const weekdayData = Object.keys(stats.by_weekday).map((day) => ({
    name: day,
    minutes: stats.by_weekday[day],
  }));

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div
          style={{
            padding: "20px",
            background: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <h3>🔥 Streak</h3>
          <p>{stats.streak} days</p>
        </div>
        <div
          style={{
            padding: "20px",
            background: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <h3>⏱️ Total Hours</h3>
          <p>{stats.total_hours} hr</p>
        </div>
        <div
          style={{
            padding: "20px",
            background: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <h3>📅 Sessions (Week)</h3>
          <p>{stats.sessions_this_week}</p>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        <div>
          <h3>Time by Subject (Minutes)</h3>
          <BarChart width={400} height={250} data={stats.by_subject}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="minutes" fill="#8884d8" />
          </BarChart>
        </div>

        <div>
          <h3>Weekly Pattern</h3>
          <BarChart width={400} height={250} data={weekdayData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="minutes" fill="#82ca9d" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}
