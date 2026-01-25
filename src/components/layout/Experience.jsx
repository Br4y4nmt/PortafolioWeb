import React from "react";
import "../../styles/experience.css";
import ArrowDownIcon from "../../assets/icons/ArrowDownIcon";

const EXPERIENCE = [
{
  role: "Soporte Técnico de Sistemas",
  company: "Vicerrectorado de Investigación – Universidad de Huánuco",
  period: "2025 - 2026",
  summary:
    "Brindé soporte técnico y mantenimiento al servidor del Repositorio Institucional de la Universidad de Huánuco, asegurando la disponibilidad, integridad y correcto funcionamiento del sistema de gestión de tesis.",
  bullets: [
    "Soporte técnico al servidor del repositorio institucional (tesis y trabajos académicos).",
    "Monitoreo del rendimiento y disponibilidad del sistema para garantizar acceso continuo.",
    "Apoyo en la gestión y publicación de contenidos académicos dentro del repositorio.",
    "Resolución de incidencias técnicas relacionadas con el acceso y funcionamiento del sistema.",
  ],
  stack: ["Linux", "Servidor Web", "DSpace", "Soporte Técnico", "Redes"],
},

  {
  role: "Frontend Developer",
  company: "Laboratorio de Transformación Digital – Universidad de Huánuco",
  period: "2024 - 2025",
  summary:
    "Desarrollé y mantuve sistemas web institucionales para la Universidad de Huánuco, participando en proyectos estratégicos orientados a la gestión académica, investigación y responsabilidad social universitaria.",
  bullets: [
    "Desarrollo de interfaces web para el Copiloto de Investigación, optimizando el seguimiento y gestión de proyectos de tesis.",
    "Implementación del sistema de Servicio Social Universitario para el control y monitoreo del cumplimiento estudiantil.",
    "Construcción del sistema de Responsabilidad Social Universitaria, facilitando la gestión de proyectos y reportes institucionales.",
    "Trabajo colaborativo con equipos backend y administrativos para adaptar los sistemas a procesos reales de la universidad.",
  ],
  stack: ["React", "Node.js", "MySQL", "Tailwind CSS", "GitHub"],
},

  {
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2023 - 2024",
    summary:
      "Mantenimiento y mejoras en aplicaciones web, soporte a producción e integración de nuevas funcionalidades.",
    bullets: [
      "Integración de pasarelas de pago y módulos internos.",
      "Migración de base de datos a PostgreSQL.",
    ],
    stack: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experiencia">
      <div className="experience-inner">
        {/* HEADER */}
        <div className="experience-top">
          <div className="experience-heading">
            <p className="experience-label">EXPERIENCIA</p>
            <h2 className="experience-title">Experiencia Profesional</h2>
            <p className="experience-subtitle">
              Mi recorrido profesional y los hitos más relevantes que he logrado en proyectos reales.
            </p>
          </div>

          <a
            href="/CV.pdf"
            download="Bryan_Junior_Medina_CV.pdf"
            className="experience-download"
          >
            Descargar CV <ArrowDownIcon size={16} />
          </a>
        </div>

        {/* TIMELINE */}
        <div className="experience-timeline">
          {/* Línea vertical */}
          <div className="experience-line" />

          {EXPERIENCE.map((item, idx) => (
            <article className="experience-item" key={`${item.role}-${idx}`}>
              {/* Dot */}
              <div className={`experience-dot ${idx === 0 ? "is-active" : ""}`} />

              {/* Card */}
              <div className="experience-card">
                <div className="experience-card-top">
                  <div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                  </div>

                  <span className="experience-period">{item.period}</span>
                </div>

                <p className="experience-summary">{item.summary}</p>

                <ul className="experience-bullets">
                  {item.bullets.map((b, i) => (
                    <li key={`${idx}-bullet-${i}`}>{b}</li>
                  ))}
                </ul>

                <div className="experience-tags">
                  {item.stack.map((t) => (
                    <span className="experience-tag" key={`${idx}-tag-${t}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
