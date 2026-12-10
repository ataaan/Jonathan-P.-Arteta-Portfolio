import '../styles/NavigationBar.css'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'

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
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/skill">Skill</NavLink>
          <NavLink to="/project">Project</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <NavLink to="/contact" className="btn btn-primary">Get in Touch</NavLink>
      </div>
    </nav>

    </>
  );
};

export default NavigationBar
