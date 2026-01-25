import React from "react";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import SectionNav from "../components/layout/SectionNav";
import About from "../components/layout/About";
import Projects from "../components/layout/Projects";
import Experience from "../components/layout/Experience";
import Contact from "../components/layout/Contact";
const Home = () => {
  return (
    <>
      <Header />

      {/* 🟢 Sección HOME */}
      <section id="home">
        <Hero />
      </section>

      {/* 🟢 Barra de navegación secundaria */}
      <SectionNav />

      {/* 🟢 Sección SOBRE MÍ */}
      <section id="sobre-mi">
        <About />   {/* ✅ Aquí va la sección real */}
      </section>

      {/* 🟢 Sección PROYECTOS */}
     <section id="proyecto">
      <Projects />
    </section>

      {/* 🟢 Sección EXPERIENCIA */}
      <section id="experiencia">
        <Experience />
      </section>

      {/* 🟢 Sección CONTACTO */}
      <section id="contacto">
        <Contact />
      </section>
    </>
  );
};

export default Home;
