import React, { useMemo, useState } from "react";
import "../../styles/projects.css";
import ProjectActions from "../ui/ProjectActions";
import GitHubIcon from "../../assets/icons/GitHubIcon";


const PROJECTS = [
  {
    id: 1,
    type: "Profesional",
    title: "Servicio Social UDH",
    desc: "Sistema web para gestionar y monitorear el progreso de los estudiantes en su servicio social, facilitando la comunicación entre estudiantes, supervisores y administradores.",
    image: "/images/servicios.png",
    tags: ["React", "MySQL", "Bootstrap", "Node.js", "Pdflib"],
    liveUrl: "https://servicio-social.sistemasudh.com",
    githubUrl: "https://github.com/Br4y4nmt/ServicioSocialUDH",
    badge: "PROFESSIONAL",
  },
  {
    id: 2,
    type: "Personal",
    title: "Facturación Electrónica",
    desc: "Aplicación web para generar y gestionar facturas electrónicas, integrando pasarelas de pago y cumpliendo con las normativas fiscales locales.",
    image: "/images/fact.png",
    tags: ["Node.js", "React", "sqlite", "Tailwind"],
    liveUrl: "https://github.com/Br4y4nmt/facturacion-frontend",
    githubUrl: "https://github.com/Br4y4nmt/facturacion-frontend",
    badge: "PERSONAL",
  },
  {
    id: 3,
    type: "Profesional",
    title: "Responsabilidad Social UDH",
    desc: "Sistema integral para gestionar proyectos de responsabilidad social universitaria, facilitando la coordinación entre estudiantes, comunidades y administradores.",
    image: "/images/rsu.png",
    tags: ["React", "Node.js", "MySQL", "Tailwind","Pdflib"],
    liveUrl: "https://rsu.sistemasudh.com/login",
    githubUrl: "https://github.com/Br4y4nmt/sistema-rsu",
    badge: "PROFESSIONAL",
  },
  {
    id: 4,
    type: "Profesional",
    title: "Copiloto 2 UDH",
    desc: "Sistema de gestion y monitoreo del proceso total del tesis de los estudiantes de la Universidad de Huánuco.",
    image: "/images/copiloto.png",
    tags: ["React", "Node.js", "tailwind", "MongoDB", "Pdflib"],
    liveUrl: "https://copiloto2.sistemasudh.com/login",
    githubUrl: "https://github.com/Transformacion-Digital-UDH/COPILOTO2-FRONTED",
    badge: "PROFESSIONAL",
  },
  {
    id: 5,
    type: "Personal",
    title: "Grazia SPA",
    desc: "Sistema web para la gestión de citas, servicios y clientes de un SPA, mejorando la experiencia del usuario y optimizando las operaciones diarias.",
    image: "/images/spa.png",
    tags: ["React native", "Node.js", "MysQL", "Tailwind"],
    liveUrl: "https://github.com/Br4y4nmt/grazia-spa-front",
    githubUrl: "https://github.com/Br4y4nmt/grazia-spa-front",
    badge: "PERSONAL",
  },
  {
    id: 6,
    type: "Profesional",
    title: "Gupo Tecbyte Huánuco",
    desc: "Sistema web para la gestión de ventas, inventario y clientes de Tecbyte Huánuco, optimizando las operaciones diarias y mejorando la experiencia del cliente.",
    image: "/images/tecbyte.png",
    tags: ["React", "Node.js", "MysQL", "MercadoPago"],
    liveUrl: "https://grupotecbyte.com/cliente",
    githubUrl: "https://github.com/Br4y4nmt/frontend-portal-autoservicio",
    badge: "PROFESSIONAL",
  },
];

const FILTERS = ["Todos", "Profesional", "Personal"];

export default function Projects() {
  const [active, setActive] = useState("Todos");

  const filtered = useMemo(() => {
    if (active === "Todos") return PROJECTS;
    return PROJECTS.filter((p) => p.type === active);
  }, [active]);

  return (
    <section className="projects" id="proyecto">
      <div className="projects-inner">

        <div className="projects-top">
          <div className="projects-heading">
            <p className="projects-label">PORTFOLIO</p>
            <h2 className="projects-title">
              Proyectos <span className="projects-title-accent">Destacados</span>
            </h2>
            <p className="projects-subtitle">
              Transformos ideas en soluciones digitales modernas. Una selección de
              proyectos donde combino arquitectura, rendimiento y experiencia de usuario.
            </p>
          </div>

          <div
            className="projects-filters"
            role="tablist"
            aria-label="Project filters"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`projects-filter ${active === f ? "is-active" : ""}`}
                onClick={() => setActive(f)}
                type="button"
                role="tab"
                aria-selected={active === f}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((p) => (
            <article key={p.id} className="project-card">

              <div className="project-media">
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="project-badge">{p.badge}</span>
              </div>

              <div className="project-body">

                <div className="project-header">
                  <h3 className="project-title">{p.title}</h3>
                  <ProjectActions
                    liveUrl={p.liveUrl}
                    githubUrl={p.githubUrl}
                  />
                </div>

                <p className="project-desc">{p.desc}</p>

                <div className="project-tech">
                  {p.tags.map((t) => (
                    <span key={t} className="project-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom">
          <a
            className="projects-github"
            href="https://github.com/Br4y4nmt"
            target="_blank"
            rel="noreferrer"
          >
          Ver perfil de GitHub <GitHubIcon size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
