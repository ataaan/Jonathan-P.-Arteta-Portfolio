import React from 'react'
import { NavLink } from 'react-router-dom';
import "../styles/Home.css"

function Home() {
    return (
        <main className = "home-section">
            <div className = "home-container">
                <div className = "home-text">
                    
                    <h1 className = "name">
                        Jonathan P. <br />Arteta
                    </h1>

                    <h2 className = "position-title">
                        UI/UX Designer | Frontend Developer
                    </h2>

                    <p className="description">
                        I design with purpose and develop with passion. I’m an UI/
                        UX Designer and Frontend developer who enjoys creating
                        clean interfaces and responsive web experiences.
                    </p>

                    <div className = "home-buttons">
                        <NavLink to="/project" className="btn btn-primary">View my Projects</NavLink>
                        <NavLink to="/contact" className="btn btn-outline">Contact me!</NavLink>

                    </div>
                </div>
                <div className = "image">
                    <img src = "/assets/arteta.png"
                    alt = "Jonathan P. Arteta"
                    className = "home-profile" />
                </div>
            </div>    
        </main>
        );
}

export default Home;