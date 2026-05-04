import PropTypes from "prop-types";
import "../styles/StudentCard.css";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
  onFavoriteToggle,
  isFavorite,
}) {
  return (
    <div className="student-card">
      <div className="card-header">
        {avatar ? (
          <img src={avatar} alt={name} className="student-avatar" />
        ) : (
          <img
            src={
              "https://unsplash.com/photos/a-man-with-a-red-hoodie-is-standing-in-front-of-a-white-background-9L5KQwOtRrQ"
            }
            alt={name}
            className="student-avatar"
          />
        )}

        <div className="student-info">
          <h3 className="student-name">{name}</h3>
          <p className="student-id">ID: {id}</p>
        </div>
        <button
          className={`favorite-btn ${isFavorite ? "favorite-active" : ""}`}
          onClick={() => onFavoriteToggle(id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          ♥
        </button>
      </div>

      <div className="card-details">
        <p className="student-major">{major}</p>
        <div className="stats-container">
          <StatBadge label="GPA" value={gpa} />
        </div>
      </div>

      <div className="courses-container">
        <h4 className="courses-title">Enrolled Courses</h4>
        <div className="courses-list">
          {courses &&
            courses.map((course, index) => (
              <CourseTag
                key={index}
                courseName={course.name}
                color={course.color}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }),
  ),
  onFavoriteToggle: PropTypes.func.isRequired,
  isFavorite: PropTypes.bool.isRequired,
};

StudentCard.defaultProps = {
  courses: [],
};

export default StudentCard;
