import { useState, useEffect } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  useEffect(() => {
    const move = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      className="pointer-events-none fixed -z-5 rounded-full"
      style={{
        width: 320, height: 320,
        left: pos.x - 160, top: pos.y - 160,
        background: "radial-gradient(circle, rgba(0,255,255,0.06) 0%, transparent 70%)",
        transition: "left 0.08s, top 0.08s"
      }}
    />
  );
}
