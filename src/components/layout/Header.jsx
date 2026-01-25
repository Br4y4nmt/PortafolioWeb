import React, { useEffect, useState } from "react";
import "../../styles/header.css";

const Header = () => {
  const [lang, setLang] = useState("ES");
  const [open, setOpen] = useState(false); // dropdown idioma
  const [menuOpen, setMenuOpen] = useState(false); // hamburguesa
  const [active, setActive] = useState("home");

  const changeLanguage = (newLang) => {
    setLang(newLang);
    setOpen(false);
  };

  // ✅ Detectar sección activa
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));

    const handleScroll = () => {
      const trigger = Math.round(window.innerHeight * 0.35);
      let current = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= trigger && rect.bottom >= trigger) {
          current = section.id;
          break;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (nearBottom) current = "contacto";
      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ✅ Bloquear scroll cuando el menú está abierto (mobile)
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [menuOpen]);

  // ✅ Cerrar con ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        {/* LEFT */}
        <div className="header-left">
          <img
            src="/images/carga.png"
            alt="BryanDev logo"
            className="header-logo"
          />
        </div>

        {/* RIGHT */}
        <div className="header-right">
          <span className="header-label">
            INGENIERO EN SISTEMAS | SOFTWARE DEVELOPER
          </span>

          {/* STATUS / SOCIALS (DESKTOP) */}
          <div className="header-status-pill">
            <div className="status-carousel">
              <div className="status-carousel-track header-socials">
                {/* GitHub */}
                <a
                  className="header-social-btn"
                  href="https://github.com/Br4y4nmt"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>GitHub</span>
                </a>

                {/* LinkedIn */}
                <a
                  className="header-social-btn"
                  href="https://www.linkedin.com/in/bryan-junior-medina-tixe-34792a2b2/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>

                {/* Instagram */}
                <a
                  className="header-social-btn"
                  href="https://www.instagram.com/brayan_medina07"
                  target="_blank"
                  rel="noreferrer"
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
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* HAMBURGER (MOBILE ONLY) */}
          <button
            className={`header-burger ${menuOpen ? "is-open" : ""}`}
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>

          {/* LANGUAGE */}
          <div className="lang-wrapper">
            <button
              className="header-lang"
              onClick={() => setOpen(!open)}
              type="button"
            >
              {lang} <span className="lang-arrow">▾</span>
            </button>

            {open && (
              <div className="lang-menu">
                <button onClick={() => changeLanguage("ES")}>🇪🇸 Español</button>
                <button onClick={() => changeLanguage("EN")}>🇺🇸 English</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ✅ OVERLAY */}
      <div
        className={`mobile-overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ✅ MOBILE DRAWER */}
      <aside className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="mobile-drawer-top">
          <div className="mobile-drawer-brand">
            {/* ✅ este logo es SOLO del menú móvil */}
            <img
              src="/images/carga.png"
              alt="Logo"
              className="mobile-drawer-logo"
            />
          </div>

          <button
            className="mobile-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close"
            type="button"
          >
            ✕
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          <button
            className={`mobile-nav-item ${active === "sobre-mi" ? "active" : ""}`}
            onClick={() => scrollToSection("sobre-mi")}
            type="button"
          >
            Sobre mí
          </button>

          <button
            className={`mobile-nav-item ${active === "proyecto" ? "active" : ""}`}
            onClick={() => scrollToSection("proyecto")}
            type="button"
          >
            Proyectos
          </button>

          <button
            className={`mobile-nav-item ${
              active === "experiencia" ? "active" : ""
            }`}
            onClick={() => scrollToSection("experiencia")}
            type="button"
          >
            Experiencia
          </button>

          <button
            className={`mobile-nav-item ${active === "contacto" ? "active" : ""}`}
            onClick={() => scrollToSection("contacto")}
            type="button"
          >
            Contacto
          </button>
        </nav>

        <div className="mobile-drawer-socials">
          <a href="https://github.com/Br4y4nmt" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bryan-junior-medina-tixe-34792a2b2/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/brayan_medina07"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </aside>
    </header>
  );
};

export default Header;
