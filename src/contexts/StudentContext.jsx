import { createContext, useEffect, useState } from "react";

export const StudentContext = createContext();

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

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);

  // Initialize students from localStorage on mount
  useEffect(() => {
    const savedStudents = localStorage.getItem("students");
    const savedFavorites = localStorage.getItem("favorites");

    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      setTimeout(() => {
        setStudents(INITIAL_STUDENT_DATA);
      }, 1500);
    }

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    setLoading(false);
  }, []);

  // Persist students to localStorage
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students]);

  // Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addStudent = (newStudent) => {
    const studentWithId = {
      ...newStudent,
      avatar:
        newStudent.avatar ||
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    };
    setStudents((prev) => [studentWithId, ...prev]);
  };

  const removeStudent = (studentId) => {
    setStudents((prev) => prev.filter((student) => student.id !== studentId));
    setFavorites((prev) => prev.filter((id) => id !== studentId));
  };

  const toggleFavorite = (studentId) => {
    setFavorites((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId],
    );
  };

  const filterStudents = (studentList) => {
    if (!searchQuery.trim()) return studentList;
    const query = searchQuery.toLowerCase();
    return studentList.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.major.toLowerCase().includes(query),
    );
  };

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

  const getFilteredAndSortedStudents = () => {
    const filtered = filterStudents(students);
    return sortStudents(filtered);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addStudent,
        removeStudent,
        getFilteredAndSortedStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
