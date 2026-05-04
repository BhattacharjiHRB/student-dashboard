import PropTypes from "prop-types";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import "../styles/DashboardHeader.css";

function DashboardHeader({ title, tagline, navItems, favoriteCount }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="header-title-section">
          <h1 className="header-title">{title}</h1>
          <p className="header-tagline">{tagline}</p>
        </div>
        <nav className="header-nav">
          <ul className="nav-list">
            {navItems &&
              navItems.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            {favoriteCount !== undefined && (
              <li className="nav-item-favorites">
                <span className="nav-favorites">♥ {favoriteCount}</span>
              </li>
            )}
            <li>
              <button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ),
  favoriteCount: PropTypes.number,
};

DashboardHeader.defaultProps = {
  navItems: [],
};

export default DashboardHeader;
