import React from "react";
import "../../styles/experience.css";
import ArrowDownIcon from "../../assets/icons/ArrowDownIcon";

const EXPERIENCE = [
  {
    role: "Senior Full Stack Developer",
    company: "TechFlow Solutions",
    period: "2025 - PRESENTE",
    summary:
      "Lideré la migración de un monolito a microservicios usando Next.js y Node.js. Mejoré métricas de rendimiento y reduje costos.",
    bullets: [
      "Arquitectura escalable e infraestructura en AWS.",
      "Implementé CI/CD con GitHub Actions, reduciendo despliegues en 60%.",
      "Mentoría a un equipo de 4 desarrolladores.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "AWS"],
  },
  {
    role: "Frontend Developer",
    company: "Creative Pulse Agency",
    period: "2018 - 2021",
    summary:
      "Desarrollé UIs responsivas y componentes reutilizables para múltiples clientes, colaborando con diseño y producto.",
    bullets: [
      "Librería de componentes reutilizables (ahorro ~30% de tiempo).",
      "Optimización de performance (Lighthouse 95+).",
    ],
    stack: ["React", "Redux", "CSS", "Firebase"],
  },
  {
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2016 - 2018",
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
