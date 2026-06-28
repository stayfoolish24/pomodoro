import React, { useState, useEffect, useRef } from "react";

const API_URL = "pomodoro-production-39f7.up.railway.app";

export default function Timer() {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [newSubject, setNewSubject] = useState("");

  // 타이머 상태 (25분 = 1500초, 5분 휴식 = 300초)
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const intervalRef = useRef(null);

  // 로컬 스토리지 복구 및 과목 불러오기
  useEffect(() => {
    fetchSubjects();
    const savedState = JSON.parse(localStorage.getItem("timerState"));
    if (savedState) {
      setTimeLeft(savedState.timeLeft);
      setIsRunning(savedState.isRunning);
      setIsBreak(savedState.isBreak);
      setSelectedSubject(savedState.selectedSubject);
    }
  }, []);

  // 타이머 로직 및 로컬 스토리지 저장
  useEffect(() => {
    localStorage.setItem(
      "timerState",
      JSON.stringify({ timeLeft, isRunning, isBreak, selectedSubject }),
    );

    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(
        () => setTimeLeft((prev) => prev - 1),
        1000,
      );
    } else if (timeLeft === 0 && isRunning) {
      handleTimerComplete();
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const fetchSubjects = async () => {
    const res = await fetch(`${API_URL}/subjects`);
    setSubjects(await res.json());
  };

  const handleAddSubject = async () => {
    if (!newSubject) return;
    const res = await fetch(`${API_URL}/subjects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newSubject }),
    });
    const data = await res.json();
    setSubjects([...subjects, data]);
    setNewSubject("");
  };

  const handleTimerComplete = async () => {
    setIsRunning(false);
    alert(
      isBreak ? "Break is over! Time to focus." : "Focus session complete!",
    );

    if (!isBreak && selectedSubject) {
      // 집중 세션 저장
      await fetch(`${API_URL}/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject_id: selectedSubject, duration: 25 }),
      });
      // 휴식 시작
      setIsBreak(true);
      setTimeLeft(300); // 5분
      setIsRunning(true);
    } else {
      // 휴식 끝, 포커스 리셋
      setIsBreak(false);
      setTimeLeft(1500);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const progress = isBreak
    ? ((300 - timeLeft) / 300) * 100
    : ((1500 - timeLeft) / 1500) * 100;

  return (
    <div>
      <h2>{isBreak ? "Break Time" : "Focus Timer"}</h2>

      {!isBreak && (
        <div style={{ marginBottom: "20px" }}>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option value="">-- Select Subject --</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            placeholder="New Subject"
          />
          <button onClick={handleAddSubject}>Add</button>
        </div>
      )}

      {/* 시각적 진행 지표 */}
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          height: "20px",
          background: "#e0e0e0",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: isBreak ? "#4caf50" : "#2196f3",
            transition: "width 1s linear",
          }}
        />
      </div>

      <h1 style={{ fontSize: "4rem" }}>{formatTime(timeLeft)}</h1>

      <div>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setTimeLeft(isBreak ? 300 : 1500);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
