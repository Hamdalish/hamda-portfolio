import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>
      <p className="skills-intro">
        Technologies I have learned and worked with.
      </p>

      <div className="skills-container">
        <div className="skill-card">
          <span>🌐</span>
          <h3>HTML</h3>
        </div>

        <div className="skill-card">
          <span>🎨</span>
          <h3>CSS</h3>
        </div>

        <div className="skill-card">
          <span>⚡</span>
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <span>⚛️</span>
          <h3>React</h3>
        </div>

        <div className="skill-card">
          <span>☕</span>
          <h3>Java</h3>
        </div>

        <div className="skill-card">
          <span>📱</span>
          <h3>Flutter - Learning</h3>
        </div>
      </div>
    </section>
  );
}

export default Skills;
