import "../styles/LoadingSpinner.css";

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading students...</p>
    </div>
  );
}

export default LoadingSpinner;
