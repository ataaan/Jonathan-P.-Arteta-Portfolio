import {Link} from 'react-router-dom'
import '../styles/About.css'

function About() {
    return (
        <main className = "about-section">
            <div className = "about-container">

                <div className = "about-image">
                    <img src = "/assets/arteta-about.png"
                    alt = "About-Arteta"
                    className = "about-profile" />

                    <div className = "about-badge">
                        <span className = "badge-dot"></span>
                        <span className = "badge-text">Jonathan P. Arteta</span>
                    </div>
                </div>

                <div className = "about-text">
                    <p className = "title">
                        About
                    </p>

                    <h1 className = "little-about-me">
                        A Little About Me
                    </h1>

                    <p className = "about-description">
                        I'm a Associate in Computer Technology graduate passionate about UI/UX design
                        and front-end development. I enjoy designing intuitive interfaces and building 
                        responsive websites that combine creativity, functionality, and a great user 
                        experience. I'm always eager to learn, grow, and bring new ideas to life through 
                        design and code.
                    </p>

                    <div className = "about-interest">
                        <h2 className = "interest-label">Interest</h2>
                        <ul className = "interest-list">
                            <li>UI/UX Design</li>
                            <li>Web Development</li>
                            <li>Web Design</li>
                            <li>Problem Solving</li>
                        </ul>
                    </div>
                </div>

            </div>
        </main>
    );
}

export default About;