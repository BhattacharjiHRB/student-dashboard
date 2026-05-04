import { useContext, useState } from "react";
import { StudentContext } from "../contexts/StudentContext";
import "../styles/AddStudentForm.css";

function AddStudentForm() {
  const { addStudent, students } = useContext(StudentContext);
  const [formData, setFormData] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.id.trim()) {
      newErrors.id = "Student ID is required";
    } else if (students.some((s) => s.id === `STU${formData.id}`)) {
      newErrors.id = "Student ID must be unique";
    }

    if (!formData.major.trim()) {
      newErrors.major = "Major is required";
    }

    if (!formData.gpa) {
      newErrors.gpa = "GPA is required";
    } else {
      const gpa = parseFloat(formData.gpa);
      if (isNaN(gpa) || gpa < 0 || gpa > 4.0) {
        newErrors.gpa = "GPA must be between 0 and 4.0";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const courses = formData.courses
      .split(",")
      .filter((course) => course.trim())
      .map((course, index) => ({
        name: course.trim(),
        color: ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#10b981"][
          index % 5
        ],
      }));

    const newStudent = {
      id: `STU${formData.id}`,
      name: formData.name,
      gpa: parseFloat(formData.gpa),
      major: formData.major,
      courses,
    };

    addStudent(newStudent);

    setFormData({
      name: "",
      id: "",
      major: "",
      gpa: "",
      courses: "",
    });
    setErrors({});

    if (onSuccess) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Add New Student</h2>

      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? "input-error" : ""}`}
          placeholder="Enter full name"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="id" className="form-label">
          Student ID
        </label>
        <input
          type="text"
          id="id"
          name="id"
          value={formData.id}
          onChange={handleChange}
          className={`form-input ${errors.id ? "input-error" : ""}`}
          placeholder="Enter numeric ID"
        />
        {errors.id && <span className="error-message">{errors.id}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="major" className="form-label">
          Major
        </label>
        <input
          type="text"
          id="major"
          name="major"
          value={formData.major}
          onChange={handleChange}
          className={`form-input ${errors.major ? "input-error" : ""}`}
          placeholder="Enter major"
        />
        {errors.major && <span className="error-message">{errors.major}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="gpa" className="form-label">
          GPA (0.0 - 4.0)
        </label>
        <input
          type="number"
          id="gpa"
          name="gpa"
          value={formData.gpa}
          onChange={handleChange}
          className={`form-input ${errors.gpa ? "input-error" : ""}`}
          placeholder="e.g., 3.8"
          step="0.1"
          min="0"
          max="4"
        />
        {errors.gpa && <span className="error-message">{errors.gpa}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="courses" className="form-label">
          Courses (comma-separated)
        </label>
        <textarea
          id="courses"
          name="courses"
          value={formData.courses}
          onChange={handleChange}
          className="form-input"
          placeholder="e.g., React Basics, Web Design, JavaScript"
          rows="3"
        />
      </div>

      <button type="submit" className="form-submit-btn">
        Add Student
      </button>
      {showSuccess && (
        <div className="success-toast">Student added successfully!</div>
      )}
    </form>
  );
}

export default AddStudentForm;
