

import React, { useState, useEffect, useMemo } from "react";
import WorkoutForm from "./components/WorkoutForm";
import SummaryStats from "./components/SummaryStats";
import WorkoutList from "./components/WorkoutList";
import FilterSortControls from "./components/FilterSortControls";
import "./App.css";

function App() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });

  const [filterType, setFilterType] = useState("");
  const [sortBy, setSortBy] = useState("dateDesc");

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => {
    setWorkouts((prev) => [workout, ...prev]);
  };

  const deleteWorkout = (id) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const workoutTypes = useMemo(() => {
    const types = workouts.map((w) => w.type);
    return [...new Set(types)];
  }, [workouts]);

  const filteredSortedWorkouts = useMemo(() => {
    let filtered = filterType
      ? workouts.filter((w) => w.type === filterType)
      : workouts;

    switch (sortBy) {
      case "dateAsc":
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "dateDesc":
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case "caloriesAsc":
        filtered.sort((a, b) => a.calories - b.calories);
        break;
      case "caloriesDesc":
        filtered.sort((a, b) => b.calories - a.calories);
        break;
      case "durationAsc":
        filtered.sort((a, b) => a.duration - b.duration);
        break;
      case "durationDesc":
        filtered.sort((a, b) => b.duration - a.duration);
        break;
      default:
        break;
    }

    return filtered;
  }, [workouts, filterType, sortBy]);

  return (
    <div className="app-container">
      <h1 className="app-title">🏋️ Fitness Tracker Dashboard</h1>
      <WorkoutForm onAddWorkout={addWorkout} />
      <FilterSortControls
        workoutTypes={workoutTypes}
        selectedType={filterType}
        onTypeChange={setFilterType}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <SummaryStats workouts={filteredSortedWorkouts} />
      <hr />
      <WorkoutList workouts={filteredSortedWorkouts} onDelete={deleteWorkout} />
    </div>
  );
}

export default App;



