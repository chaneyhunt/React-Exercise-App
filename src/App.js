import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import "./App.css";

function App() {

  const [selectedExercise, setSelectedExercise] = useState(null);

  return (
    <div className="app-container">
      {selectedExercise ? (

        selectedExercise.type === "repetition" ? (
          <RepetitionExercise 
            name={selectedExercise.name} 
            setMenu={() => setSelectedExercise(null)} 
          />
        ) : (
          <DurationExercise 
            name={selectedExercise.name} 
            setMenu={() => setSelectedExercise(null)} 
          />
        )
      ) : (

        <>
          <h1 className="main-title">Daily Exercises</h1>
          <div className="menu-list">
            <button className="start-btn" onClick={() => setSelectedExercise({name: "Push Ups", type: "repetition"})}>Push Ups</button>
            <button className="start-btn" onClick={() => setSelectedExercise({name: "Running", type: "duration"})}>Running</button>
            <button className="start-btn" onClick={() => setSelectedExercise({name: "Plank", type: "repetition"})}>Plank</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;