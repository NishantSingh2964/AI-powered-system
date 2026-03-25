'use client';
import React, { useMemo, useState, useEffect } from 'react';

const Particle = ({ delay }: { delay: number }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const style = useMemo(() => {
    if (!mounted) return {};
    return {
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDelay: `${delay}s`,
      transform: `rotateX(${Math.random() * 360}deg) rotateY(${Math.random() * 360}deg)`,
    };
  }, [delay, mounted]);

  if (!mounted) return null;

  return (
    <div 
      className="absolute w-4 h-12 md:w-8 md:h-24 bg-[#00f0ff]/10 border border-[#00f0ff]/20 backdrop-blur-sm animate-float-3d"
      style={style}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#00f0ff]/20 to-transparent"></div>
    </div>
  );
};

export default function FloatingParticles() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => Array.from({ length: 15 }), []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden [perspective:1500px] transform-style-3d">
      {particles.map((_, i) => (
        <Particle key={i} delay={i * 0.5} />
      ))}

      <style jsx>{`
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        @keyframes float3d {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg);
            opacity: 0.3;
          }
          33% {
            transform: translate3d(50px, -100px, 200px) rotateX(120deg) rotateY(45deg);
            opacity: 0.6;
          }
          66% {
            transform: translate3d(-50px, 100px, -200px) rotateX(240deg) rotateY(-45deg);
            opacity: 0.2;
          }
        }
        .animate-float-3d {
          animation: float3d 25s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
