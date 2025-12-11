import React from "react";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import SectionNav from "../components/layout/SectionNav";
import About from "../components/layout/About";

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

      {/* 🟢 Sección PROYECTO */}
      <section id="proyecto">
        <div style={{ height: "80vh" }}></div> {/* Temporal */}
      </section>

      {/* 🟢 Sección EXPERIENCIA */}
      <section id="experiencia">
        <div style={{ height: "80vh" }}></div> {/* Temporal */}
      </section>

      {/* 🟢 Sección CONTACTO */}
      <section id="contacto">
        <div style={{ height: "80vh" }}></div> {/* Temporal */}
      </section>
    </>
  );
};

export default Home;
