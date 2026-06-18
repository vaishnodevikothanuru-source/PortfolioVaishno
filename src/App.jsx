import "./App.css";

function App() {
  return (
    <div style={{ backgroundColor: "antiquewhite" }}>
      <header>
        <div className="header">
          <h1>KOTHANURU VAISHNO DEVI</h1>
          <p>UG Student | Web Development Learner</p>
          <p>Passionate about building</p>
          <hr />
        </div>
      </header>

      <div className="nav">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certificate">Certificate</a>
        <a href="#contact">Contact</a>
      </div>

      <section id="about" className="card about">
        <h2>About Me</h2>
        <p>
          I am a <strong>B.Tech Computer Science</strong> Student with passion
          for Frontend Development.
        </p>
        <p>Currently learning HTML and CSS.</p>
      </section>

      <section id="skills" className="card skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>Python</li>
        </ul>
      </section>

      <section id="projects" className="card projects">
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Student Portfolio Website:</strong> Created using HTML and
            CSS
          </li>
          <li>
            <strong>Login Form:</strong> Responsive form using HTML and CSS
          </li>
        </ul>
      </section>

      <section id="education" className="card Education">
        <h2>Education</h2>
        <p>
          <strong>B.Tech in Computer Science</strong>
        </p>
        <br />
        <p>KLH UNIVERSITY | 2025 - 2029</p>
      </section>

      <section id="certificate" className="card Certificate">
        <h2>Certifications</h2>
        <ul>
          <li>HTML & CSS - FreeCodeCamp</li>
          <li>Python Basics - Coursera</li>
        </ul>
      </section>

      <section id="contact" className="card contact">
        <h2>Contact Me</h2>
        <p>Email: vaishno@gmail.com</p>
        <p>LinkedIn: vaishno</p>
      </section>

      <footer>
        <p>2029 VAISHNO DEVI | UG Student Portfolio</p>
      </footer>
    </div>
  );
}

export default App;