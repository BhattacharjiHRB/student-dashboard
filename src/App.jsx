import { useEffect, useState } from "react";
import "./App.css";
import DashboardHeader from "./components/DashboardHeader";
import LoadingSpinner from "./components/LoadingSpinner";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";

const INITIAL_STUDENT_DATA = [
  {
    id: "STU001",
    name: "Alice Johnson",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    gpa: 3.9,
    major: "Computer Science",
    courses: [
      { name: "React Basics", color: "#6366f1" },
      { name: "Web Design", color: "#ec4899" },
      { name: "JavaScript", color: "#14b8a6" },
    ],
  },
  {
    id: "STU002",
    name: "Bob Smith",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    gpa: 3.7,
    major: "Data Science",
    courses: [
      { name: "Python", color: "#f59e0b" },
      { name: "ML Basics", color: "#10b981" },
    ],
  },
  {
    id: "STU003",
    name: "Carol Davis",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    gpa: 3.8,
    major: "Software Engineering",
    courses: [
      { name: "NodeJS", color: "#6366f1" },
      { name: "REST APIs", color: "#ef4444" },
      { name: "Databases", color: "#14b8a6" },
      { name: "Testing", color: "#f59e0b" },
    ],
  },
  {
    id: "STU004",
    name: "David Lee",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    gpa: 3.6,
    major: "Artificial Intelligence",
    courses: [
      { name: "Deep Learning", color: "#ec4899" },
      { name: "Computer Vision", color: "#14b8a6" },
    ],
  },
];

const headerNavItems = [
  { label: "Home", href: "#" },
  { label: "Students", href: "#" },
  { label: "Courses", href: "#" },
  { label: "Reports", href: "#" },
];

function App() {
  // State Management
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);

  // Simulated API Fetch with 1.5s delay
  useEffect(() => {
    const fetchStudents = () => {
      setTimeout(() => {
        setStudents(INITIAL_STUDENT_DATA);
        setLoading(false);
      }, 1500);
    };

    fetchStudents();
  }, []);

  // Update document title based on displayed students count
  useEffect(() => {
    const filteredCount = getFilteredAndSortedStudents().length;
    document.title = `Dashboard — ${filteredCount} Student${filteredCount !== 1 ? "s" : ""}`;
  }, [searchQuery, sortBy, students]);

  // Filter function
  const filterStudents = (studentList) => {
    if (!searchQuery.trim()) return studentList;

    const query = searchQuery.toLowerCase();
    return studentList.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.major.toLowerCase().includes(query),
    );
  };

  // Sort function
  const sortStudents = (studentList) => {
    const sorted = [...studentList];

    switch (sortBy) {
      case "name-asc":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "gpa-desc":
        return sorted.sort((a, b) => b.gpa - a.gpa);
      case "default":
      default:
        return sorted;
    }
  };

  // Get filtered and sorted students
  const getFilteredAndSortedStudents = () => {
    const filtered = filterStudents(students);
    return sortStudents(filtered);
  };

  // Handle favorite toggle
  const handleFavoriteToggle = (studentId) => {
    setFavorites((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId],
    );
  };

  // Calculate stats
  const filteredStudents = getFilteredAndSortedStudents();
  const averageGPA =
    filteredStudents.length > 0
      ? (
          filteredStudents.reduce((sum, student) => sum + student.gpa, 0) /
          filteredStudents.length
        ).toFixed(2)
      : 0;
  const totalCredits = filteredStudents.length * 90;

  if (loading) {
    return (
      <div className="app-container">
        <DashboardHeader
          title="Student Dashboard"
          tagline="Track your academic progress and enrolled courses"
          navItems={headerNavItems}
        />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="app-container">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track your academic progress and enrolled courses"
        navItems={headerNavItems}
        favoriteCount={favorites.length}
      />

      <SearchBar query={searchQuery} onQueryChange={setSearchQuery} />

      <SortControls sortBy={sortBy} onSortChange={setSortBy} />

      <div
        style={{
          display: "flex",
          gap: "var(--spacing-lg)",
          marginBottom: "var(--spacing-xl)",
          flexWrap: "wrap",
        }}
      >
        <StatBadge label="Total Students" value={filteredStudents.length} />
        <StatBadge label="Favorites" value={favorites.length} />
        <StatBadge label="Average GPA" value={averageGPA} />
        <StatBadge label="Total Credits" value={totalCredits} />
      </div>

      {filteredStudents.length > 0 ? (
        <div className="students-grid">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={favorites.includes(student.id)}
            />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "var(--spacing-2xl)",
            color: "var(--text-secondary)",
          }}
        >
          <p style={{ fontSize: "var(--font-size-lg)" }}>
            No students found matching "{searchQuery}"
          </p>
        </div>
      )}

      <footer className="footer">
        <p>&copy; 2024 Student Dashboard. All rights reserved.</p>
      </footer>
    </div>
  );
}

App.propTypes = {};

export default App;
