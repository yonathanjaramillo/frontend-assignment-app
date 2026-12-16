import { Link, NavLink } from "react-router-dom";

// Sticky top navigation bar with links to the Home and Search pages.
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          User Behavior Data
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active fw-bold" : "")
                }
                to="/search"
              >
                Search Through Dataset
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
