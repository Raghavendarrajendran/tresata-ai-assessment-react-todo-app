import React from "react";
import "../styles/FilterBar.css";

export type FilterType = "all" | "completed" | "incomplete";

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  onFilterChange,
}) => {
  return (
    <div className="filter-bar">
      <button
        className={`filter-button ${activeFilter === "all" ? "active" : ""}`}
        onClick={() => onFilterChange("all")}
      >
        All
      </button>
      <button
        className={`filter-button ${activeFilter === "completed" ? "active" : ""}`}
        onClick={() => onFilterChange("completed")}
      >
        Completed
      </button>
      <button
        className={`filter-button ${activeFilter === "incomplete" ? "active" : ""}`}
        onClick={() => onFilterChange("incomplete")}
      >
        Incomplete
      </button>
    </div>
  );
};
