import '../styles/Skills.css';

interface SkillItem {
  name: string;
  description: string;
  icon: string;
}

interface SkillCategory {
  heading: string;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    heading: '01 | Frontend',
    items: [
      {
        name: 'React.js',
        description: 'Builds interactive user interfaces using reusable components.',
        icon: '/assets/react.png',
      },
      {
        name: 'HTML',
        description: 'Used to Structure web pages and organize website contents.',
        icon: '/assets/html.png',
      },
      {
        name: 'CSS',
        description: 'Used to style websites, create layouts, and make pages responsive.',
        icon: '/assets/css.png',
      },
      {
        name: 'JavaScript',
        description: 'Adds interactivity and dynamic functionality to web applications.',
        icon: '/assets/js.png',
      },
      {
        name: 'TypeScript',
        description: 'Adds static typing to JavaScript to help catch errors and write more reliable code.',
        icon: '/assets/ts.png',
      },
    ],
  },
  {
    heading: '02 | Backend',
    items: [
      {
        name: 'Node.js',
        description: 'Runs JavaScript on the server to build backend logic and APIs.',
        icon: '/assets/node.png',
      },
    ],
  },
  {
    heading: '03 | Database',
    items: [
      {
        name: 'MySQL',
        description: 'Stores and manages structured data for web applications.',
        icon: '/assets/mysql.png',
      },
    ],
  },
  {
    heading: '04 | Tools and Design',
    items: [
      {
        name: 'Figma',
        description: 'Creates UI/UX designs, wireframes, prototypes, and design layouts.',
        icon: '/assets/figma.png',
      },
      {
        name: 'Canva',
        description: 'Used to create visual designs, presentations, social media graphics, and other creative content.',
        icon: '/assets/canva.png',
      },
      {
        name: 'VS Code',
        description: 'Used to write, edit, debug, and manage code when developing websites and applications.',
        icon: '/assets/vscode.png',
      },
    ],
  },
];

function Skills() {
  return (
    <main className="skills-page">
      <div className="skills-container">
        <p className="skills-label">SKILLS</p>
        <h1 className="skills-title">Skills &amp; Tech Stacks</h1>

        {skillCategories.map((category) => (
          <section className="skills-group" key={category.heading}>
            <h2 className="skills-category-title">{category.heading}</h2>

            <div className="skills-grid">
              {category.items.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-card-header">
                    <span className="skill-badge">{skill.name}</span>
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="skill-icon"
                    />
                  </div>
                  <p className="skill-description">{skill.description}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export default Skills;
