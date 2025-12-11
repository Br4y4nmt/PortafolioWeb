import React from "react";
import "../../styles/about.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-inner">
        <div className="about-left">
          <p className="about-label">SOFTWARE DEVELOPER</p>

          <h2 className="about-title">
            Bryan Junior Medina Tixe
          </h2>

          <p className="about-intro">
            <strong>Hola, soy Bryan.</strong> Ingeniero en Sistemas e Informática y Desarrollador Full Stack. 
            Veo el código no como un fin, sino como una herramienta para crear soluciones claras, eficientes y orientadas al usuario.
             Mi enfoque combina la lógica del backend con la experiencia fluida y moderna del frontend.
          </p>

          <p className="about-body">
           Tengo experiencia en desarrollo de software,
            implementación de tecnologías TI, inteligencia artificial y gestión de proyectos. 
            He trabajado en aplicaciones web, sistemas internos y proyectos a medida.
             Mi objetivo es construir productos con menos fricción y más impacto, priorizando rendimiento, 
             escalabilidad y una excelente experiencia de usuario.
          </p>
          <div className="about-metrics">
            <div className="about-metric">
              <span className="about-metric-number">01+</span>
              <span className="about-metric-label">Años de experiencia</span>
            </div>

            <div className="about-metric">
              <span className="about-metric-number">10+</span>
              <span className="about-metric-label">Proyectos</span>
            </div>

            <div className="about-metric">
              <span className="about-metric-number">100%</span>
              <span className="about-metric-label">Compromiso</span>
            </div>
          </div>

          <div className="about-actions">
            <a href="#" className="about-btn about-btn-primary">
              Descargar CV <span className="about-btn-arrow">↗</span>
            </a>

            <a href="#proyecto" className="about-btn about-btn-secondary">
              Ver Portafolio
            </a>
          </div>
        </div>
        
        <div className="about-divider"></div>
        <aside className="about-right">
          <div className="stack-card">
            <div className="stack-card-header">
              <span className="stack-dot" />
              <span className="stack-title">Stack Tecnológico</span>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">FRONTEND & UI</p>
              <div className="stack-tags">
                <span className="stack-tag">React</span>
                <span className="stack-tag">Next.js</span>
                <span className="stack-tag">Tailwind CSS</span>
                <span className="stack-tag">TypeScript</span>
                <span className="stack-tag">Vite</span>
              </div>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">BACKEND & DATA</p>
              <div className="stack-tags">
                <span className="stack-tag">Node.js</span>
                <span className="stack-tag">Express</span>
                <span className="stack-tag">PostgreSQL</span>
                <span className="stack-tag">MySQL</span>
                <span className="stack-tag">MongoDB</span>
              </div>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">INFRAESTRUCTURA & TOOLS</p>
              <div className="stack-tags">
                <span className="stack-tag">AWS</span>
                <span className="stack-tag">Docker</span>
                <span className="stack-tag">CI/CD</span>
                <span className="stack-tag">Git</span>
              </div>
            </div>

            <div className="stack-footer">
              Stack actualizado 2025
            </div>
          </div>
        </aside>

      </div>
    </section>
  );
};

export default About;
