import React, { useState, useRef } from 'react';

const GlowCard = ({ children, className = "" }) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-slate-900 ${className}`}
    >
      {/* The Glow Overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition duration-300"
        style={{
          opacity,
          background:`radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(120,119,198,0.3), transparent 40%)`,
        }}
      />
      
      {/* Your Card Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlowCard;