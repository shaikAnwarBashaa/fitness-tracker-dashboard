
// import React, { useState } from "react";
// import "./WorkoutForm.css";

// export default function WorkoutForm({ onAddWorkout }) {
//   const [type, setType] = useState("");
//   const [duration, setDuration] = useState("");
//   const [calories, setCalories] = useState("");
//   const [date, setDate] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!type || !duration || !calories || !date) {
//       alert("⚠️ Please fill in all fields");
//       return;
//     }

//     onAddWorkout({
//       id: Date.now(),
//       type,
//       duration: Number(duration),
//       calories: Number(calories),
//       date,
//     });

//     // Reset form
//     setType("");
//     setDuration("");
//     setCalories("");
//     setDate("");
//   };

//   return (
//     <form className="workout-form" onSubmit={handleSubmit}>
//       <h2>Add New Workout</h2>

//       <input
//         type="text"
//         placeholder="Workout Type (e.g., Running)"
//         value={type}
//         onChange={(e) => setType(e.target.value)}
//       />

//       <input
//         type="number"
//         placeholder="Duration (minutes)"
//         value={duration}
//         onChange={(e) => setDuration(e.target.value)}
//       />

//       <input
//         type="number"
//         placeholder="Calories Burned"
//         value={calories}
//         onChange={(e) => setCalories(e.target.value)}
//       />

//       <input
//         type="date"
//         value={date}
//         onChange={(e) => setDate(e.target.value)}
//       />

//       <button type="submit">Add Workout</button>
//     </form>
//   );
// }





import React, { useState } from "react";
import "./WorkoutForm.css";

export default function WorkoutForm({ onAddWorkout }) {
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!type || !duration || !calories || !date) {
      alert("⚠️ Please fill in all fields");
      return;
    }

    onAddWorkout({
      id: Date.now(),
      type,
      duration: Number(duration),
      calories: Number(calories),
      date,
    });

    // Reset form after submit
    setType("");
    setDuration("");
    setCalories("");
    setDate("");
  };

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <h2 className="form-title">➕ Add New Workout</h2>

      <input
        type="text"
        placeholder="Workout Type (e.g., Running)"
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="form-input"
      />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="form-input"
      />

      <input
        type="number"
        placeholder="Calories Burned"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        className="form-input"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-input"
      />

      <button type="submit" className="submit-btn">
        Add Workout
      </button>
    </form>
  );
}
