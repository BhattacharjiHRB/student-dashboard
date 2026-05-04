import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import "../styles/SearchBar.css";

function SearchBar() {
  const { students, searchQuery, setSearchQuery } = useContext(StudentContext);

  // Filter students based on search query
  const filteredStudents =
    students?.filter((student) =>
      `${student.name} ${student.major}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
    ) || [];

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

      {searchQuery && filteredStudents.length > 0 && (
        <div className="search-results">
          {filteredStudents.map((student) => (
            <div key={student.id} className="search-result-item">
              <img
                src={student.avatar}
                alt={`${student.name}'s avatar`}
                className="result-avatar"
              />
              <div className="result-name">{student.name}</div>
              <div className="result-major">{student.major}</div>
            </div>
          ))}
        </div>
      )}
      {/* Show "No results" message */}
      {searchQuery && filteredStudents.length === 0 && (
        <div className="search-no-results">
          No students found matching "{searchQuery}"
        </div>
      )}
    </div>
  );
}

export default SearchBar;
