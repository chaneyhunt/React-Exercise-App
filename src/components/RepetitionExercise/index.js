import React, { useState } from "react";

function RepetitionExercise({ name, setMenu }) {
  const [count, setCount] = useState(0);

  return (
    <div className="exercise-screen">
      <button className="back-btn" onClick={setMenu}>‹ MAIN MENU</button>
      <h1 className="exercise-title">{name}</h1>
      
      
      <div className="counter-container">
        <button className="circle-btn" onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
        <span className="count-display">{count}</span>
        <button className="circle-btn" onClick={() => setCount(count + 1)}>+</button>
      </div>

      <div className="button-group">
        <button className="action-btn" onClick={() => setCount(0)}>RESET</button>
      </div>
    </div>
  );
}

export default RepetitionExercise;