import { NavLink, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();
  const findActive = location.pathname === '/' || location.pathname.startsWith('/notes/');

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" aria-label="PeerNotes home">
          <span className="brand-name">PeerNotes</span>
          <span className="brand-subtitle">Columbia</span>
        </NavLink>
        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={() => `nav-link${findActive ? ' active active-find' : ''}`}
                aria-current={findActive ? 'page' : undefined}
              >
                Find Notes
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/upload"
                className={({ isActive }) => `nav-link${isActive ? ' active active-upload' : ''}`}
              >
                Upload Notes
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/request"
                className={({ isActive }) => `nav-link${isActive ? ' active active-request' : ''}`}
              >
                Request Notes
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
