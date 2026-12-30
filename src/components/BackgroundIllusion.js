import React, { useState, useEffect } from 'react';

function BackgroundIllusion({ darkMode }) {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-500 ${
        darkMode ? 'bg-[#090d16]' : 'bg-[#f8fafc]'
      }`}
    >
      {/* 1. Kursorga ergashuvchi yorug'lik iluziyasi (Interactive Spotlight) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: darkMode
            ? `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.16), transparent 45%)`
            : `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), transparent 40%)`,
        }}
      />

      {/* 2. Yuqori qismdagi Aurora nurlari */}
      <div
        className={`absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full blur-[110px] transition-colors duration-500 ${
          darkMode ? 'bg-indigo-600/20' : 'bg-indigo-300/20'
        }`}
      />
      <div
        className={`absolute top-20 right-1/4 w-[400px] h-[400px] rounded-full blur-[110px] transition-colors duration-500 ${
          darkMode ? 'bg-violet-600/20' : 'bg-violet-300/20'
        }`}
      />

      {/* 3. 3D Perspektiv Panjara Iluziyasi */}
      <div
        className="absolute inset-0 [perspective:800px]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 5%, black 40%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 5%, black 40%, black 85%, transparent 100%)',
        }}
      >
        <div
          className={`w-full h-[140%] -mt-[10%] transition-opacity duration-500 ${
            darkMode ? 'opacity-60' : 'opacity-40'
          }`}
          style={{
            transform: 'rotateX(55deg) scale(1.2)',
            backgroundImage: darkMode
              ? `linear-gradient(to right, rgba(99, 102, 241, 0.25) 1px, transparent 1px),
                 linear-gradient(to bottom, rgba(99, 102, 241, 0.25) 1px, transparent 1px)`
              : `linear-gradient(to right, rgba(99, 102, 241, 0.18) 1px, transparent 1px),
                 linear-gradient(to bottom, rgba(99, 102, 241, 0.18) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* 4. Yengil nuqtali tekstura */}
      <div
        className={`absolute inset-0 [background-size:24px_24px] ${
          darkMode
            ? 'bg-[radial-gradient(#475569_0.8px,transparent_0.8px)] opacity-30'
            : 'bg-[radial-gradient(#94a3b8_0.8px,transparent_0.8px)] opacity-25'
        }`}
      />
    </div>
  );
}

export default BackgroundIllusion;
