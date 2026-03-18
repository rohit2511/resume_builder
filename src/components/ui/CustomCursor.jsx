import React, { useEffect, useState } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";

export function CustomCursor() {
  const { x, y } = useMousePosition();
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    function handleOver(e) {
      const target = e.target;
      if (target && target.closest(".cursor-hover")) {
        setIsHovering(true);
      }
    }

    function handleOut(e) {
      const target = e.target;
      if (target && target.closest(".cursor-hover")) {
        setIsHovering(false);
      }
    }

    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    return () => {
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  const size = isHovering ? 26 : 14;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-screen"
      style={{
        transform: `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`,
        transition: "transform 0.08s ease-out, width 0.15s ease-out, height 0.15s ease-out"
      }}
    >
      <div
        className="rounded-full bg-[var(--neon-cyan)] shadow-[0_0_18px_rgba(0,245,255,0.9)]"
        style={{
          width: size,
          height: size,
          opacity: 0.9,
          boxShadow: isHovering
            ? "0 0 26px rgba(0,245,255,0.9), 0 0 42px rgba(123,47,255,0.7)"
            : "0 0 18px rgba(0,245,255,0.8)"
        }}
      />
    </div>
  );
}

export default CustomCursor;

