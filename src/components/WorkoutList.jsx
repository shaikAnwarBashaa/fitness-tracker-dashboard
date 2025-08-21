// import React from "react";

// export default function WorkoutList({ workouts, onDelete }) {
//   if (workouts.length === 0) {
//     return <p>No workouts added yet.</p>;
//   }

//   return (
//     <ul style={{ listStyle: "none", padding: 0 }}>
//       {workouts.map(({ id, type, duration, calories, date }) => (
//         <li
//           key={id}
//           style={{
//             marginBottom: "12px",
//             padding: "10px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <div>
//             <strong>{type}</strong> on {new Date(date).toLocaleDateString()} <br />
//             Duration: {duration} min | Calories burned: {calories}
//           </div>
//           <button
//             onClick={() => onDelete(id)}
//             style={{
//               background: "#e74c3c",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               padding: "6px 10px",
//               cursor: "pointer",
//             }}
//           >
//             Delete
//           </button>
//         </li>
//       ))}
//     </ul>
//   );
// }

import React from "react";
import "./WorkoutList.css";

export default function WorkoutList({ workouts, onDelete }) {
  if (workouts.length === 0) {
    return <p className="empty-text">No workouts added yet.</p>;
  }

  return (
    <ul className="workout-list">
      {workouts.map(({ id, type, duration, calories, date }) => (
        <li key={id} className="workout-item">
          <div>
            <strong>{type}</strong> on {new Date(date).toLocaleDateString()} <br />
            Duration: {duration} min | Calories burned: {calories}
          </div>
          <button onClick={() => onDelete(id)} className="delete-btn">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}



















