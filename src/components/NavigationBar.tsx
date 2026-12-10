import '../styles/NavigationBar.css'
import { NavLink } from 'react-router-dom'


function NavigationBar() {

  return (
    <>
    <head>
      <title>Jonathan P. Arteta</title>
      <link rel="icon" type="image/png" href="/assets/fb.png" />
    </head>

    <nav className="NavigationBar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/skill">Skill</NavLink>
      <NavLink to="/project">Project</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>

    </>
  )
}

export default NavigationBar
