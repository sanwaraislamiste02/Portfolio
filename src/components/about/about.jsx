import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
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
  );
};

export default About;