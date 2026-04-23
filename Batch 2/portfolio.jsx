import React, { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Journey from "../Batch 1/Journey";
import Skills from "../Batch 1/Skills";
import Projects from "../Batch 1/Projects";
import Contact from "../Batch 1/Contact";
import Footer from "../Batch 1/Footer";

const Portfolio = () => {
  const [pirateMode, setPirateMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("pirateMode") === "true";
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("pirateMode", String(pirateMode));
    if (pirateMode) {
      document.body.classList.add("pirate-mode");
    } else {
      document.body.classList.remove("pirate-mode");
    }
  }, [pirateMode]);

  return (
    <div className="min-h-screen bg-[#050b14] text-[#e8d5a7] overflow-x-hidden">
      <Header pirateMode={pirateMode} setPirateMode={setPirateMode} />
      <main>
        <Hero pirateMode={pirateMode} />
        <Journey />
        <Skills pirateMode={pirateMode} />
        <Projects pirateMode={pirateMode} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
