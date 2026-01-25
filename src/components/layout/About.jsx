import React from "react";
import "../../styles/about.css";
import ArrowDownIcon from "../../assets/icons/ArrowDownIcon";

import TechMarquee from "../ui/TechMarquee";
import { TECH_STACK } from "../../data/techStack";

const About = () => {
  return (
    <section className="about" id="sobre-mi">
      <div className="about-inner">
        <div className="about-left">
          <p className="about-label">SOFTWARE DEVELOPER</p>

          <h2 className="about-title">Bryan Junior Medina Tixe</h2>

          <p className="about-intro">
            <strong>Hola, soy Bryan.</strong> Ingeniero en Sistemas e Informática y
            Desarrollador Full Stack. Veo el código no como un fin, sino como una
            herramienta para crear soluciones claras, eficientes y orientadas al
            usuario. Mi enfoque combina la lógica del backend con la experiencia
            fluida y moderna del frontend.
          </p>

          <p className="about-body">
            Tengo experiencia en desarrollo de software, implementación de tecnologías
            TI, inteligencia artificial y gestión de proyectos. He trabajado en
            aplicaciones web, sistemas internos y proyectos a medida. Mi objetivo es
            construir productos con menos fricción y más impacto, priorizando
            rendimiento, escalabilidad y una excelente experiencia de usuario.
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
            <a
              href="/CV.pdf"
              download="Bryan_Junior_Medina_CV.pdf"
              className="about-btn about-btn-primary"
            >
              Descargar CV <ArrowDownIcon size={16} />
            </a>

            <a href="#proyecto" className="about-btn about-btn-secondary">
              Ver Portafolio
            </a>
          </div>
        </div>

        <div className="about-divider" />

        <aside className="about-right">
          <div className="stack-card">
            <div className="stack-card-header">
              <span className="stack-dot" />
              <span className="stack-title">Stack Tecnológico</span>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">FRONTEND & UI</p>
              <div className="stack-tags">
                {(TECH_STACK.frontend ?? []).map((t) => (
                  <span className="stack-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">BACKEND & DATA</p>
              <div className="stack-tags">
                {(TECH_STACK.backend ?? []).map((t) => (
                  <span className="stack-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-group">
              <p className="stack-group-label">INFRAESTRUCTURA & TOOLS</p>
              <div className="stack-tags">
                {(TECH_STACK.tools ?? []).map((t) => (
                  <span className="stack-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-footer">Stack actualizado 2026</div>
          </div>
        </aside>
      </div>

      <TechMarquee
  items={TECH_STACK.marquee ?? []}
  speed={28}
/>
    </section>
  );
};

export default About;
