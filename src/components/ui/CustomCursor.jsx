import { useEffect, useState } from "react";
import "../../styles/cursor.css";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="custom-cursor"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`
      }}
    />
  );
};

export default CustomCursor;
