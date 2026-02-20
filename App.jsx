import "./App.css";
import { useState } from "react";

import myPhoto from "./assets/IMG-111.jpeg";


function App() {
  const [category, setCategory] = useState("frontend");

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">ISTE</div>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h4>WELCOME</h4>
          <h1>Hi, I'm <span>Sanwara Islam Iste</span></h1>
          <h2>I’m a Web Developer</h2>
          <p>
            Passionate about building modern, secure and creative web applications.
          </p>
          <button>Get In Touch</button>
        </div>

        <div className="hero-image">
        <img src={myPhoto} alt="profile" />

        </div>
      </section>

      {/* ABOUT */}
      <section className="about">
        <div className="about-text">
          <h3>About Me</h3>
          <h2>I Am Available For Web Projects</h2>
          <p>
            I build responsive websites using React, JavaScript and modern tools.
            I focus on performance, clean UI and security.
          </p>
          <div className="stats">
            <div><h3>10+</h3><p>Projects</p></div>
            <div><h3>2+</h3><p>Years Learning</p></div>
            <div><h3>5+</h3><p>Technologies</p></div>
          </div>
        </div>
      </section>

{/* SKILLS */}
<section className="skills">
  <h2>My Skills</h2>

  <div className="skill-category">
    <button onClick={() => setCategory("frontend")}>
      Frontend
    </button>

    {category === "frontend" && (
      <div className="skill-list">
        <p>HTML</p>
        <p>CSS</p>
        <p>JavaScript</p>
        <p>React</p>
      </div>
    )}
  </div>

  <div className="skill-category">
    <button onClick={() => setCategory("backend")}>
      Backend
    </button>

    {category === "backend" && (
      <div className="skill-list">
        <p>Node.js</p>
        <p>Express</p>
        <p>MongoDB</p>
      </div>
    )}
  </div>

  <div className="skill-category">
    <button onClick={() => setCategory("tools")}>
      Tools
    </button>

    {category === "tools" && (
      <div className="skill-list">
        <p>Git</p>
        <p>VS Code</p>
        <p>Figma</p>
      </div>
    )}
  </div>
</section>

      {/* PROJECTS */}
      <section className="projects">
        <h2>Projects</h2>

        <div className="project-cards">
          <div className="card">
            <h3>Scholarship Finder</h3>
            <p>Database project for Bangladeshi students.</p>
          </div>

          <div className="card">
            <h3>Security Analyzer</h3>
            <p>Website vulnerability detection system.</p>
          </div>

          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Modern React portfolio design.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2>Services I Provide</h2>
        <div className="service-box">
          <div>Web Design</div>
          <div>Frontend Development</div>
          <div>Database Design</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        Contact: isteislam0@gmail.com | All Rights Reserved
      </footer>

    </div>
  );
}

export default App;
