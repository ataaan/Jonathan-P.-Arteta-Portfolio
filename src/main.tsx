import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NavigationBar from './components/NavigationBar.tsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

import './styles/index.css'
import Home from './components/Home.tsx'
import About from './components/About.tsx'
import Skills from './components/Skills.tsx'
import Project from './components/Project.tsx'
import Contact from './components/Contact.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path = "/" element={<Home />} />
        <Route path = "/about" element={<About />} />
        <Route path = "/skill" element={<Skills />} />
        <Route path = "/project" element={<Project />} />
        <Route path = "/contact" element={<Contact />} />
      </Routes>
    
    </BrowserRouter>
  </StrictMode>,
)
