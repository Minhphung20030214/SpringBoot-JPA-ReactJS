import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="topbar">
      <div className="container app-container topbar-inner">
        <NavLink className="brand" to="/">
          <span className="brand-mark">LB</span>
          <span>
            <strong>LibraryBoard</strong>
            <small>Quan ly thu vien hien dai</small>
          </span>
        </NavLink>

        <nav className="topnav">
          <NavLink
            className={({ isActive }) => `topnav-link${isActive ? " active" : ""}`}
            to="/"
          >
            Danh sach sach
          </NavLink>
          <NavLink
            className={({ isActive }) => `topnav-link${isActive ? " active" : ""}`}
            to="/add"
          >
            Them sach
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
