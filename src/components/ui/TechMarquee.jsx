import React, { useMemo } from "react";
import "../../styles/techMarquee.css";

const TechMarquee = ({ items = [], speed = 10, iconSize = 18 }) => {
  // duplicamos para loop infinito suave
  const duplicated = useMemo(() => [...items, ...items], [items]);
  const half = items.length;

  return (
    <div className="tech-marquee">
      <div
        className="tech-marquee-track"
        style={{ animationDuration: `${speed}s` }}
      >
        {duplicated.map((item, idx) => {
          const Icon = item.icon;
          const isClone = idx >= half;

          return (
            <div
              className="tech-marquee-item"
              key={`${item.label}-${idx}`}
              aria-hidden={isClone ? "true" : "false"}
            >
              {Icon ? <Icon size={iconSize} /> : null}
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      {/* fades */}
      <div className="tech-marquee-fade left" />
      <div className="tech-marquee-fade right" />
    </div>
  );
};

export default TechMarquee;
