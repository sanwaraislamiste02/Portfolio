import React from "react";
import "./App.css";
import Background from "./components/background/background"; 
import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import About from "./components/about/about";
import Education from "./components/education/education";
import Skills from "./components/Skills/Skills";
import Projects from "./components/projects/projects";
import Services from "./components/services/services";
import Footer from "./components/footer/footer";

function App() {
  return (
    <div className="app">
      <Background /> 
      
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Services />
      <Footer />
    </div>
  );
}

export default App;