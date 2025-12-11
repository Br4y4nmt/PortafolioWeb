// src/components/layout/Header.jsx
import React, { useState } from "react";
import "../../styles/header.css";

const Header = () => {
  const [lang, setLang] = useState("ES");
  const [open, setOpen] = useState(false);

  const changeLanguage = (newLang) => {
    setLang(newLang);
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <img
            src="/images/carga.png"
            alt="BryanDev logo"
            className="header-logo"
          />
        </div>

        <div className="header-right">
          <span className="header-label">INGENIERO EN SISTEMAS | SOFTWARE DEVELOPER</span>

          <div className="header-status-pill">
            <span className="status-dot" />
            <div className="status-carousel">
              <div className="status-carousel-track">
                <span>Disponible para proyectos •</span>
                <span>Disponible para proyectos •</span>
              </div>
            </div>
          </div>

          <div className="lang-wrapper">
            <button
              className="header-lang"
              onClick={() => setOpen(!open)}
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
    </header>
  );
};

export default Header;
