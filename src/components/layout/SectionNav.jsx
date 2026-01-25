import React, { useEffect, useState } from "react";
import "../../styles/sectionNav.css";

const SectionNav = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));

    const handleScroll = () => {
      // ✅ Punto de activación (más estable que fijo en 150)
      const trigger = Math.round(window.innerHeight * 0.35);
      let current = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= trigger && rect.bottom >= trigger) {
          current = section.id;
          break;
        }
      }

      // ✅ Caso especial: cuando llegas al final, activa "contacto"
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (nearBottom) current = "contacto";

      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    // ✅ importante: calcula al cargar
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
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
          type="button"
        >
          HOME
        </button>

        <button
          className={`section-nav-item ${active === "sobre-mi" ? "active" : ""}`}
          onClick={() => scrollToSection("sobre-mi")}
          type="button"
        >
          SOBRE MI
        </button>

        <button
          className={`section-nav-item ${active === "proyecto" ? "active" : ""}`}
          onClick={() => scrollToSection("proyecto")}
          type="button"
        >
          PROYECTOS
        </button>

        <button
          className={`section-nav-item ${active === "experiencia" ? "active" : ""}`}
          onClick={() => scrollToSection("experiencia")}
          type="button"
        >
          EXPERIENCIA
        </button>

        <button
          className={`section-nav-item ${active === "contacto" ? "active" : ""}`}
          onClick={() => scrollToSection("contacto")}
          type="button"
        >
          CONTACTO
        </button>
      </div>
    </nav>
  );
};

export default SectionNav;
