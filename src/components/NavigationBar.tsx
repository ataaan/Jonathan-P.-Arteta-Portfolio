import '../styles/NavigationBar.css'
import { NavLink } from 'react-router-dom'

function NavigationBar() {

  return (
    <>
    <head>
      <title>Jonathan P. Arteta</title>
      <link rel="icon" type="image/png" href="/assets/fb.png" />
    </head>

    <nav className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="navbar-name">Jonathan P. Arteta</NavLink>

        <div className="navbar-links">
          <NavLink to="/" className="navbar-item">Home</NavLink>
          <NavLink to="/about" className="navbar-item">About</NavLink>
          <NavLink to="/skill" className="navbar-item">Skill</NavLink>
          <NavLink to="/project" className="navbar-item">Project</NavLink>
          <NavLink to="/contact" className="navbar-item">Contact</NavLink>
        </div>

        <NavLink to="/contact" className="btn btn-primary">Get in Touch</NavLink>
      </div>
    </nav>

    </>
  );
};

export default NavigationBar
