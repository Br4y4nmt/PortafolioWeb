import React, { useEffect, useState } from "react";
import "../../styles/sectionNav.css";

const SectionNav = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    
    const handleScroll = () => {
      let current = "";

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          current = section.id;
        }
      });

      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="section-nav">
      <div className="section-nav-pill">

        <button
          className={`section-nav-item ${active === "home" ? "active" : ""}`}
          onClick={() => scrollToSection("home")}
        >
          HOME
        </button>

        <button
          className={`section-nav-item ${active === "sobre-mi" ? "active" : ""}`}
          onClick={() => scrollToSection("sobre-mi")}
        >
          SOBRE MI
        </button>

        <button
          className={`section-nav-item ${active === "proyecto" ? "active" : ""}`}
          onClick={() => scrollToSection("proyecto")}
        >
          PROYECTO
        </button>

        <button
          className={`section-nav-item ${active === "experiencia" ? "active" : ""}`}
          onClick={() => scrollToSection("experiencia")}
        >
          EXPERIENCIA
        </button>

        <button
          className={`section-nav-item section-nav-item--accent ${
            active === "contacto" ? "active" : ""
          }`}
          onClick={() => scrollToSection("contacto")}
        >
          CONTACTO <span className="section-nav-arrow">↗</span>
        </button>

      </div>
    </nav>
  );
};

export default SectionNav;
