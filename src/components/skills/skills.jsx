import React, { useState } from "react";
import "./Skills.css";

const Skills = () => {
  const [category, setCategory] = useState("frontend");

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>
      <div className="skill-category">
        <button onClick={() => setCategory("frontend")}>Frontend</button>
        {category === "frontend" && (
          <div className="skill-list">
            <p>HTML</p><p>CSS</p><p>JavaScript</p><p>React</p>
          </div>
        )}
      </div>
      <div className="skill-category">
        <button onClick={() => setCategory("backend")}>Backend</button>
        {category === "backend" && (
          <div className="skill-list">
            <p>Node.js</p><p>Express</p><p>MongoDB</p>
          </div>
        )}
      </div>
      <div className="skill-category">
        <button onClick={() => setCategory("tools")}>Tools</button>
        {category === "tools" && (
          <div className="skill-list">
            <p>Git</p><p>VS Code</p><p>Figma</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;