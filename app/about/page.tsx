'use client';
import React from 'react';
import AboutHero from '../components/AboutHero';
import AboutPhilosophy from '../components/AboutPhilosophy';
import AboutArchitecture from '../components/AboutArchitecture';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden relative">
      {/* Dynamic Technical Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Radial Depth Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#00f0ff]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-[#00f0ff]/3 blur-[100px] rounded-full"></div>
        
        {/* Subtle 3D Mesh Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: `linear-gradient(#00f0ff 1.5px, transparent 1.5px), linear-gradient(90deg, #00f0ff 1.5px, transparent 1.5px)`,
            backgroundSize: '100px 100px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
            transform: 'perspective(1000px) rotateX(60deg) translateY(100px) scale(2)'
          }}
        ></div>
      </div>

      <div className="relative z-10">
        <AboutHero />
        <div className="reveal-3d">
          <AboutPhilosophy />
        </div>
        <div className="reveal-3d">
          <AboutArchitecture />
        </div>
        <Footer />
      </div>
    </main>
  );
}
