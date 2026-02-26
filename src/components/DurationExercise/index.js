import React, { useState, useEffect } from "react";

function DurationExercise({ name, setMenu }) {
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div className="exercise-screen">
      <button className="back-btn" onClick={setMenu}>‹ MAIN MENU</button>
      <h1 className="exercise-title">{name}</h1>
      
      <div className="timer-display">{formatTime(timer)}</div>

      <div className="button-group">
        <button className="action-btn start" onClick={() => setRunning(true)}>START</button>
        <button className="action-btn stop" onClick={() => setRunning(false)}>STOP</button>
        <button className="action-btn reset" onClick={() => { setTimer(0); setRunning(false); }}>RESET</button>
      </div>
    </div>
  );
}

export default DurationExercise;