import { NavLink } from 'react-router-dom';
import './Navbar.css';

// Navigation bar used across the whole app.
// Uses React Router's <NavLink> so switching pages never triggers
// a full-page reload, and the active route gets a distinct style.
export default function Navbar() {
  const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' nav-link-active' : '');

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span className="brand-name">Sanjeevani</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/doctors" className={linkClass}>
            Doctors
          </NavLink>
          <NavLink to="/booking" className={linkClass}>
            Book a Visit
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
