

import React from "react";
import "./FilterSortControls.css"; // Import CSS file

export default function FilterSortControls({
  workoutTypes,
  selectedType,
  onTypeChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="filter-sort-container">
      {/* Filter by workout type */}
      <div className="control-group">
        <label htmlFor="filter-type" className="control-label">
          Filter by Type:
        </label>
        <select
          id="filter-type"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          className="dropdown"
        >
          <option value="">All</option>
          {workoutTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Sort workouts */}
      <div className="control-group">
        <label htmlFor="sort-by" className="control-label">
          Sort by:
        </label>
        <select
          id="sort-by"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="dropdown"
        >
          <option value="dateDesc">Date (Newest)</option>
          <option value="dateAsc">Date (Oldest)</option>
          <option value="caloriesDesc">Calories (High to Low)</option>
          <option value="caloriesAsc">Calories (Low to High)</option>
          <option value="durationDesc">Duration (Long to Short)</option>
          <option value="durationAsc">Duration (Short to Long)</option>
        </select>
      </div>
    </div>
  );
}
