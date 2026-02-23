import React from "react";
import "./Education.css";

const Education = () => {
  return (
    <section id="education" className="education">
      <h2>Education</h2>
      <div className="education-box">
        <div className="edu-card">
          <h3>University</h3>
          <p>BSc in Computer Science</p>
          <p>Metropolitan University</p>
          <p>2022 - Present</p>
        </div>
        <div className="edu-card">
          <h3>College</h3>
          <p>A-Levels</p>
          <p>Sylhet Grammar School</p>
          <p>2019 - 2021</p>
        </div>
        <div className="edu-card">
          <h3>School</h3>
          <p>IGCSE</p>
          <p>Sylhet Grammar School</p>
          <p>2017 - 2019</p>
        </div>
      </div>
    </section>
  );
};

export default Education;