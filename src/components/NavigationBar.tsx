import '../styles/NavigationBar.css'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'

function NavigationBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <title>Jonathan P. Arteta</title>
      <link rel="icon" type="image/png" href="/assets/fb.png" />


    <nav className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="navbar-name">Arteta, Jonathan P.</NavLink>

        <div className="navbar-links">
          <NavLink to="/" end className="navbar-item">Home</NavLink>
          <NavLink to="/about" className="navbar-item">About</NavLink>
          <NavLink to="/skill" className="navbar-item">Skill</NavLink>
          <NavLink to="/project" className="navbar-item">Project</NavLink>
          <NavLink to="/contact" className="navbar-item">Contact</NavLink>
        </div>

        <NavLink to="/contact" className="btn btn-primary">Get in Touch</NavLink>

        <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}aria-label="Togel navigation menu">
        {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
          <div className="mobile-menu">
            <NavLink to="/" end className="mobile-nav-item" onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/about" className="mobile-nav-item" onClick={closeMenu}>
              About
            </NavLink>
            <NavLink to="/skill" className="mobile-nav-item" onClick={closeMenu}>
              Skill
            </NavLink>
            <NavLink to="/project" className="mobile-nav-item" onClick={closeMenu}>
              Project
            </NavLink>
            <NavLink to="/contact" className="mobile-nav-item" onClick={closeMenu}>
              Contact
            </NavLink>
          </div>
        )}

    </nav>

    </>
  );
}

export default NavigationBar
