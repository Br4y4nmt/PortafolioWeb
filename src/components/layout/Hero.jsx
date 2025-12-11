import React from "react";
import "../../styles/hero.css";
import WhatsAppIcon from "../../assets/icons/WhatsAppIcon";

const phone = "51956224252";
const message = encodeURIComponent("Hola, vi tu portafolio y quiero más información.");
const whatsappURL = `https://wa.me/${phone}?text=${message}`;

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-inner">

        <div className="hero-left">
          <div className="hero-image-wrapper">
            <img src="/images/perfil3.png" alt="Perfil" className="hero-image" />
            <div className="hero-image-fade"></div>
            </div>
        </div>

        <div className="hero-right">
          <p className="hero-tag">SOFTWARE DEVELOPER</p>

          <h1 className="hero-title">
            Ingeniero en sistemas <br />
            E informatica
          </h1>

          <p className="hero-description">
           Transformo ideas en soluciones digitales modernas, escalables y optimizadas para brindar experiencias excepcionales a tus usuarios.
          </p>

          <a href={whatsappURL} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
          <span>Hablemos por WhatsApp</span>
          <div className="whatsapp-icon">
            <WhatsAppIcon />
          </div>
        </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
