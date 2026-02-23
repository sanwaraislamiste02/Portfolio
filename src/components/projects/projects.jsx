import React from "react";
import "./Projects.css";
import scholarshipImg from "../../assets/finding-the-right-scholarships.jpg"; 
import securityImg from "../../assets/images.png";
import heartImg from "../../assets/8_Main_Types_of_Heart_Disease.jpg";

const Projects = () => {
  // 2. PROJECT DATA ARRAY
  const projectData = [
    {
      title: "Scholarship Finder",
      desc: "Database project for Bangladeshi students.",
      link: "https://github.com/sanwaraislamiste02/scholarship-finder-project",
      image: scholarshipImg, // Used the import here
      color: "#fc4dff" 
    },
    {
      title: "Security Analyzer",
      desc: "Website vulnerability detection system.",
      link: "https://github.com/sanwaraislamiste02/Phishing-Detection-using-ML",
      image: securityImg, // Used the import here
      color: "#00bfff" 
    },
    {
      title: "Heart Disease Prediction",
      desc: "ML-based heart disease prediction system.",
      link: "https://github.com/sanwaraislamiste02/Heart-Disease-Prediction-using-ML",
      image: heartImg, // Used the import here
      color: "#a855f7" 
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-cards">
        {projectData.map((project, index) => (
          <div 
            className="card" 
            key={index} 
          /*used for glow*/
            style={{ "--hover-color": project.color }}
          >
            <img src={project.image} alt={project.title} className="project-img" />
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="github-btn"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;