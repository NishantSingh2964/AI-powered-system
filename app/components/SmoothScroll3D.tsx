'use client';
import React, { useEffect, useRef, useState } from 'react';

export default function SmoothScroll3D({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [skew, setSkew] = useState(0);

  useEffect(() => {
    let lastScroll = window.scrollY;
    let speed = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const diff = currentScroll - lastScroll;
      speed = diff * 0.15; // Velocity multiplier
      lastScroll = currentScroll;
      
      // Limit skew
      const targetSkew = Math.max(Math.min(speed, 10), -10);
      setSkew(targetSkew);
    };

    const animate = () => {
      // Smoothly return skew to 0
      setSkew((prev) => prev * 0.92);
      requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`transition-transform duration-300 ease-out will-change-transform`}
      style={{ 
        transformOrigin: 'center center',
        perspective: '2000px',
      }}
    >
      {/* Background Parallax Grid Layer */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03]">
         <div className="absolute inset-0" style={{ 
           backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', 
           backgroundSize: '80px 80px',
           transform: `translateY(${skew * 2}px) translateZ(-100px) rotateX(10deg)` 
         }}></div>
      </div>
      
      {children}
    </div>
  );
}
