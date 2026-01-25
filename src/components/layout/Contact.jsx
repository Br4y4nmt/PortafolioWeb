import React, { useMemo, useState } from "react";
import "../../styles/contact.css";
import WhatsAppIcon from "../../assets/icons/Whatspp";
import emailjs from "@emailjs/browser";
import { swalTheme } from "../../utils/swalTheme";
import { Toast } from "../../utils/toast";
import Swal from "sweetalert2";



const INTERESTS = ["Diseño Web", "Desarrollo", "Interacción", "Otro"];

export default function Contact() {
  const [active, setActive] = useState("Desarrollo");


    const whatsappLink = useMemo(() => {
    const phone = "51956224252"; 
    const text = encodeURIComponent(
      `Hola Bryan, buen día.

    Estoy interesado(a) en tus servicios de ${active}. ¿Podrías brindarme más información (tiempos, costos y proceso de trabajo)?

    Gracias.`
        );
        return `https://wa.me/${phone}?text=${text}`;
      }, [active]);





  const mailTo = useMemo(() => {
      const subject = encodeURIComponent("Contacto desde mi Portafolio");
      const body = encodeURIComponent(
        `Hola Bryan,\n\nMe interesa: ${active}\n\nMensaje:\n`
      );
      return `mailto:juniormt805@gmail.com?subject=${subject}&body=${body}`;
    }, [active]);
    const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};


const sendEmail = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.message) {
    Toast.fire({
    icon: "warning",
    title: "Completa nombre, correo y mensaje.",
  });
    return;
  }

  try {
    setSending(true);

    Swal.fire({
      ...swalTheme,
      title: "Enviando mensaje...",
      text: "Por favor espera un momento",
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => Swal.showLoading(),
    });

    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        interest: active,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    Swal.close();

    Swal.fire({
  ...swalTheme,
  icon: "success",
  title: "Mensaje enviado",
  text: "Gracias por contactarme. Te responderé a la brevedad.",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
  allowOutsideClick: true,
});


    setForm({ name: "", email: "", message: "" });
  } catch (error) {
    console.error(error);
    Swal.close();

    Swal.fire({
      ...swalTheme,
      icon: "error",
      title: "Error al enviar",
      text: "Ocurrió un problema. Inténtalo nuevamente.",
    });
  } finally {
    setSending(false);
  }
};



  return (
    <section className="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <div className="contact-pill">
            <span className="contact-pill-dot" />
            <span>DISPONIBLE PARA NUEVOS PROYECTOS</span>
          </div>

          <h2 className="contact-title">
            Creemos <br />
            <span className="contact-accent">algo</span> <br />
            distintivo.
          </h2>

          <p className="contact-subtitle">
            ¿Listo para llevar tu presencia digital al siguiente nivel? Ya sea una renovación
            completa o una nueva funcionalidad, estoy aquí para ayudarte a lograr tus objetivos.
          </p>

          <div className="contact-block">
            <p className="contact-block-label">CONTÁCTAME</p>
            <a className="contact-email" href={mailTo}>
              juniormt805@gmail.com <span className="contact-email-arrow">↗</span>
            </a>
          </div>

          <div className="contact-meta">
            <div className="contact-meta-item">
              <p className="contact-meta-label">EN LA WEB</p>
              <div className="contact-social">
                <a
                    className="contact-social-btn"
                    href="https://github.com/Br4y4nmt"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                    </svg>
                </a>

                <a
                    className="contact-social-btn"
                    href="https://www.linkedin.com/in/bryan-junior-medina-tixe-34792a2b2/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                </a>

                <a
                className="contact-social-btn"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon width={18} height={18} />
              </a>


                <a
                    className="contact-social-btn"
                    href="https://www.instagram.com/brayan_medina07"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                >
                    <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37a4 4 0 1 1-7.87 1.18 4 4 0 0 1 7.87-1.18z" />
                    <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                    </svg>
                </a>
                </div>

            </div>

            <div className="contact-meta-item">
              <p className="contact-meta-label">UBICACIÓN</p>
              <div className="contact-location">
                <span className="contact-location-dot" />
                <span>Huánuco - Perú</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-card" onSubmit={sendEmail}>
            <div className="contact-fields">
              <div className="contact-field">
                <label className="contact-label">NOMBRE</label>
                <input
                  className="contact-input"
                  placeholder="Tu nombre"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label className="contact-label">CORREO</label>
                <input
                  className="contact-input"
                  placeholder="tuemail@ejemplo.com"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />

              </div>
            </div>

            <div className="contact-interest">
              <label className="contact-label">ME INTERESA...</label>
              <div className="contact-chips">
                {INTERESTS.map((x) => (
                  <button
                    key={x}
                    type="button"
                    className={`contact-chip ${active === x ? "is-active" : ""}`}
                    onClick={() => setActive(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>

            <div className="contact-message">
              <label className="contact-label">MENSAJE</label>
             <textarea
              className="contact-textarea"
              placeholder="Cuéntame sobre tu proyecto..."
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
            />

            </div>

            <button type="submit" className="contact-submit" disabled={sending}>
            {sending ? "Enviando..." : "Enviar mensaje"}
          </button>

          </form>
        </div>
      </div>
    </section>
  );
}
