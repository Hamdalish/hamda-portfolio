import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="project-container">
        <div className="project-card">
          <h3>
            <h3>🧮 Calculator</h3>
          </h3>
          <p>A simple calculator built using HTML, CSS and JavaScript.</p>
          <span>HTML • CSS • JavaScript</span>
        </div>

        <div className="project-card">
          <h3>🌤️Weather App</h3>
          <p>A weather application that displays weather information.</p>
          <span>HTML • CSS • JavaScript</span>
        </div>

        <div className="project-card">
          <h3>📿Tasbeeh Counter</h3>
          <p>A digital counter for counting Tasbeeh.</p>
          <span>HTML • CSS • JavaScript</span>
        </div>

        <div className="project-card">
          <h3> 🤖React Chatbot</h3>
          <p>A chatbot interface built with React.</p>
          <span>React</span>
        </div>

        <div className="project-card">
          <h3>🛍️ Online Shopping Website</h3>
          <p>A shopping website frontend built with React.</p>
          <span>React • CSS</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
