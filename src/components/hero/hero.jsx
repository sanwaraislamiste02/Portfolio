import React from "react";
import "./Hero.css";
import myPhoto from "../../assets/IMG-111.jpeg";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-text">
        <h4>WELCOME</h4>
        <h1>Hi, I'm <span>Sanwara Islam Iste</span></h1>
        <h2>I’m a Web Developer</h2>
        <p>Passionate about building modern, secure and creative web applications.</p>
        <a href="mailto:isteislam00@gmail.com">
          <button>Get In Touch</button>
        </a>
      </div>
      <div className="hero-image">
        <div className="glow-circle">
          <img src={myPhoto} alt="profile" />
        </div>
      </div>
    </section>
  );
};

export default Hero;