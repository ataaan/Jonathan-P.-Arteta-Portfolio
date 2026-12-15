import '../styles/Skills.css';

function Skills() {
  return (
    <main className="skills-page">
      <div className="skills-container">
        <p className="skills-label">SKILLS</p>
        <h1 className="skills-title">Skills &amp; Tech Stacks</h1>

        {/* 01 | Frontend */}
        <section className="skills-group">
          <h2 className="skills-category-title">01 | Frontend</h2>

          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">React.js</span>
                <img src="/assets/react.png" alt="React.js" className="skill-icon" />
              </div>
              <p className="skill-description">
                Builds interactive user interfaces using reusable components.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">HTML</span>
                <img src="/assets/html.png" alt="HTML" className="skill-icon" />
              </div>
              <p className="skill-description">
                Used to Structure web pages and organize website contents.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">CSS</span>
                <img src="/assets/css.png" alt="CSS" className="skill-icon" />
              </div>
              <p className="skill-description">
                Used to style websites, create layouts, and make pages responsive.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">JavaScript</span>
                <img src="/assets/js.png" alt="JavaScript" className="skill-icon" />
              </div>
              <p className="skill-description">
                Adds interactivity and dynamic functionality to web applications.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">TypeScript</span>
                <img src="/assets/ts.png" alt="TypeScript" className="skill-icon" />
              </div>
              <p className="skill-description">
                Adds static typing to JavaScript to help catch errors and write more reliable code.
              </p>
            </div>
          </div>
        </section>

        {/* 02 | Backend */}
        <section className="skills-group">
          <h2 className="skills-category-title">02 | Backend</h2>

          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">Node.js</span>
                <img src="/assets/node.png" alt="Node.js" className="skill-icon" />
              </div>
              <p className="skill-description">
                Runs JavaScript on the server to build backend logic and APIs.
              </p>
            </div>
          </div>
        </section>

        {/* 03 | Database */}
        <section className="skills-group">
          <h2 className="skills-category-title">03 | Database</h2>

          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">MySQL</span>
                <img src="/assets/mysql.png" alt="MySQL" className="skill-icon" />
              </div>
              <p className="skill-description">
                Stores and manages structured data for web applications.
              </p>
            </div>
          </div>
        </section>

        {/* 04 | Tools and Design */}
        <section className="skills-group">
          <h2 className="skills-category-title">04 | Tools and Design</h2>

          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">Figma</span>
                <img src="/assets/figma.png" alt="Figma" className="skill-icon" />
              </div>
              <p className="skill-description">
                Creates UI/UX designs, wireframes, prototypes, and design layouts.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">Canva</span>
                <img src="/assets/canva.png" alt="Canva" className="skill-icon" />
              </div>
              <p className="skill-description">
                Used to create visual designs, presentations, social media graphics, and other creative content.
              </p>
            </div>

            <div className="skill-card">
              <div className="skill-card-header">
                <span className="skill-badge">VS Code</span>
                <img src="/assets/vscode.png" alt="VS Code" className="skill-icon" />
              </div>
              <p className="skill-description">
                Used to write, edit, debug, and manage code when developing websites and applications.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Skills;
