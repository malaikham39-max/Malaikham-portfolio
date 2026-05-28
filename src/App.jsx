import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./components/sections/Navbar";
import Experience from "./components/sections/Experience";
import Certificates from "./components/sections/Certificates";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";

function App() {
  const [name, setName] = useState("name");

  const handleChange = () => {
    setName("malaikham")
  };
  return (
    <>
      <Navbar />
      <Hero/>
      <About/>
      <Skills/>
      <Experience />
      <Certificates/>
      <Projects />
      <Contact />
      
    </>
  );
}

export default App;
