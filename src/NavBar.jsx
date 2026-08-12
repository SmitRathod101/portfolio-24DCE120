import { Link } from "react-router-dom";

function NavBar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

export default NavBar;