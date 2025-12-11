import React from "react";
import "../../styles/loader.css";

const Loader = ({ progress = 0 }) => {
  return (
    <div className="loader">
      <div
        className="loader-glow"
        style={{ opacity: (progress / 100) * 0.25 }}
      />

      <div className="loader-inner">
        <div className="loader-logo-wrapper">
          <img
            src="/images/carga.png"
            alt="Logo base"
            className="loader-logo-img loader-logo-img-base"
          />

          <img
            src="/images/carga.png"
            alt="Logo color"
            className="loader-logo-img loader-logo-img-colored"
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
            }}
          />
        </div>

        <div className="loader-bar">
          <div
            className="loader-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="loader-text">
          Frontend Developer — Loading {progress}%
        </p>
      </div>
    </div>
  );
};

export default Loader;
