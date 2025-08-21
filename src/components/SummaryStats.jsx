// // import React from "react";

// // export default function SummaryStats({ workouts }) {
// //   const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
// //   const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);

// //   return (
// //     <div style={{ marginBottom: "20px" }}>
// //       <h2>Summary</h2>
// //       <p>Total Duration: {totalDuration} minutes</p>
// //       <p>Total Calories Burned: {totalCalories}</p>
// //     </div>
// //   );
// // }
// import React from "react";
// import "./SummaryStats.css"; // link to external stylesheet

// export default function SummaryStats({ workouts }) {
//   if (workouts.length === 0) {
//     return <p className="no-stats">No workouts yet. Add one to see stats!</p>;
//   }

//   const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
//   const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);

//   return (
//     <div className="stats-container">
//       <h2 className="stats-title">Summary</h2>
//       <div className="stats-grid">
//         <div className="stat-card">
//           <h3>Total Workouts</h3>
//           <p>{workouts.length}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Total Duration</h3>
//           <p>{totalDuration} min</p>
//         </div>
//         <div className="stat-card">
//           <h3>Total Calories</h3>
//           <p>{totalCalories}</p>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import "./SummaryStats.css"; // Import CSS file

export default function SummaryStats({ workouts }) {
  if (workouts.length === 0) {
    return (
      <p className="no-stats">
        No workouts yet. Add one to see your progress!
      </p>
    );
  }

  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);

  return (
    <div className="stats-container">
      <h2 className="stats-title">Summary</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Workouts</h3>
          <p>{workouts.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Duration</h3>
          <p>{totalDuration} min</p>
        </div>
        <div className="stat-card">
          <h3>Total Calories</h3>
          <p>{totalCalories}</p>
        </div>
      </div>
    </div>
  );
}
