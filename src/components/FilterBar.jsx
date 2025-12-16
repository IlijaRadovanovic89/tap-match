import "@styles/FilterBar.css";

const filters = [
  { id: "all", label: "All" },
  { id: "premier-league", label: "Premier League" },
  { id: "near-me", label: "Pubs near me" },
  { id: "friends-only", label: "Friends only" },
  { id: "trending", label: "Trending" },
];

const FilterBar = ({ activeFilter, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <div className="chips">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`chip ${activeFilter === filter.id ? "active" : ""}`}
            onClick={() => onFilterChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
