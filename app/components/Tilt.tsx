'use client';
import React, { useState, useRef } from 'react';

export default function Tilt({ children, className = "", style = {}, ...props }: { children: React.ReactNode, className?: string, style?: React.CSSProperties } & React.HTMLAttributes<HTMLDivElement>) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - top) / height;
    const y = (e.clientX - left) / width;
    
    // Tilt intensity
    const multiplier = 15;
    const rotateX = (x - 0.5) * multiplier;
    const rotateY = (y - 0.5) * -multiplier;
    
    setRotate({ x: rotateX, y: rotateY });
  };

  const onMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`will-change-transform ${className}`}
      style={{
        ...style,
        transform: `${style.transform || ''} perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
        transformStyle: 'preserve-3d',
        transition: rotate.x === 0 && rotate.y === 0 ? 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' : 'none'
      }}
      {...props}
    >
      {children}
    </div>
  );
}
