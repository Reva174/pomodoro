import { useEffect, useRef, useState } from "react";
import "../styles/timer.css";

const MODES = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const Timer = () => {
  const [mode, setMode] = useState("focus");
  const [time, setTime] = useState(MODES.focus);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(
    Number(localStorage.getItem("sessions")) || 0
  );

  const bellRef = useRef(null);

  useEffect(() => {
    bellRef.current = new Audio("/bell.mp3");
  }, []);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          setRunning(false);
          bellRef.current?.play();

          if (mode === "focus") {
            setSessions((s) => {
              const updated = s + 1;
              localStorage.setItem("sessions", updated);
              return updated;
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, mode]);

  useEffect(() => {
    setTime(MODES[mode]);
    setRunning(false);
  }, [mode]);

  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <div className="timer">
      <h1 className="title">Aesthetic Pomodoro</h1>

      <div className="modes">
        {["focus", "short", "long"].map((m) => (
          <button
            key={m}
            className={mode === m ? "active" : ""}
            onClick={() => setMode(m)}
            disabled={running}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="clock">
        {minutes}:{seconds}
      </div>

      <div className="controls">
        <button onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => setTime(MODES[mode])}>Reset</button>
      </div>

      <p className="sessions">Focus sessions today: {sessions}</p>
    </div>
  );
};

export default Timer;
