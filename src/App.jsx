import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">Y<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Yashwitha</span>
          </h1>

          <h2>AI & ML Student | Aspiring Software Developer</h2>

          <p className="description">
            I love building applications, solving problems,
            and exploring new technologies. I am passionate
            about software development and continuously
            improving my coding skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View My Projects
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="circle">
            <span>Y</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">About <span>Me</span></h2>

        
      <div className="about-card">
      <h3>Aspiring Software Developer | AI & ML Student</h3>

    <p>
      I am a passionate B.Tech Computer Science student
      specializing in Artificial Intelligence and Machine
      Learning. I enjoy exploring technology, solving
      problems, and building practical applications.
    </p>

    <p>
      My technical interests include Java programming,
      Data Structures and Algorithms, Python, SQL,
      and Full Stack Web Development. I am continuously
      strengthening my programming skills through
      hands-on projects and learning.
    </p>

    <p>
      I believe in continuous improvement, creativity,
      and turning ideas into meaningful solutions.
      My goal is to become a skilled software developer
      and contribute to innovative technology projects.
    </p>
</div>

      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">My <span>Skills</span></h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Java</h3>
            <p>Programming & OOP</p>
          </div>

          <div className="skill-card">
            <h3>Python</h3>
            <p>Programming Fundamentals</p>
          </div>

          <div className="skill-card">
            <h3>DSA</h3>
            <p>Problem Solving</p>
          </div>

          <div className="skill-card">
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="skill-card">
            <h3>SQL</h3>
            <p>Database Fundamentals</p>
          </div>

          <div className="skill-card">
            <h3>HTML & CSS</h3>
            <p>Web Design</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title">My <span>Projects</span></h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>QuizMaster</h3>

            <p>
              A quiz application project designed to provide
              an interactive quiz experience with questions,
              answers, and score tracking.
            </p>

            <span>Java | Spring Boot | MySQL</span>
          </div>

          <div className="project-card">
            <h3>Smart Healthcare Diagnosis (HealthAssist AI)</h3>
            
              <p>
                An AI-powered healthcare assistant using RAG to retrieve
                relevant medical information and provide context-based
                responses to healthcare queries.
              </p>

              <span>Python | FastAPI | LangChain | ChromaDB | Llama 3</span>
          </div>

          <div className="project-card">
            <h3>Student Management System</h3>

            <p>
              A web application to manage student information
              with CRUD operations such as adding, viewing,
              updating, and deleting student records.
            </p>

            <span>React | Node.js | MongoDB</span>
          </div>

          <div className="project-card">
            <h3>Personal Portfolio</h3>

            <p>
              My personal portfolio website showcasing my
              education, technical skills, projects, and
              development journey.
            </p>

            <span>React | JavaScript | CSS</span>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <h2 className="section-title">Contact <span>Me</span></h2>

        <p>
          I'm always interested in learning, collaborating,
          and exploring new opportunities.
        </p>

        <div className="contact-links">
          <a href="mailto:yashuvuradi@gmail.com">
            Email Me
          </a>

          <a
            href="https://github.com/YashwithaVuradi"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/vuradi-yashwitha-730a343bb"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Yashwitha | Personal Portfolio</p>
        <p>Built with React & CSS</p>
      </footer>

    </div>
  )
}

export default App


