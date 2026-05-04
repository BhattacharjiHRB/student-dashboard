import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import "../styles/SearchBar.css";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search by name or major..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button
          className="search-clear-btn"
          onClick={() => setSearchQuery("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
