'use client';
import React from 'react';
import Tilt from './Tilt';

export default function AboutPhilosophy() {
  return (
    <section className="w-full bg-black py-32 px-6 md:px-12 relative overflow-hidden" id="philosophy">
      <div className="max-w-[1700px] mx-auto flex flex-col lg:flex-row gap-24 items-start">
        
        {/* Left Side: Sticky 3D Graphic */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-40">
          <Tilt className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#050505]">
             {/* Holographic Polyhedron Simulation */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 relative preserve-3d animate-spin-slow">
                   
                   {/* Central Energy Core */}
                   <div className="absolute inset-x-[35%] inset-y-[35%] bg-[#00f0ff] rounded-full blur-2xl animate-pulse opacity-100 z-10"></div>
                   <div className="absolute inset-x-[45%] inset-y-[45%] bg-white rounded-full shadow-[0_0_30px_#00f0ff] z-20"></div>

                    {/* Outer Polyhedron Facets (8 facets for optimized rendering) */}
                    {[...Array(8)].map((_, i) => (
                      <div 
                        key={i} 
                        className="absolute inset-0 border-[1.5px] border-[#00f0ff]/40 bg-[#00f0ff]/10 shadow-[inset_0_0_15px_rgba(0,240,255,0.1)] transform-gpu"
                        style={{ 
                          transform: `rotateY(${i * 45}deg) translateZ(120px) rotateX(${i % 2 === 0 ? 45 : -45}deg)`,
                          opacity: 0.5
                        }}
                      ></div>
                    ))}

                   {/* Orbiting Rings */}
                   <div className="absolute inset-[-15%] border border-[#00f0ff]/10 rounded-full animate-spin-reverse rotate-x-45 opacity-20"></div>
                </div>
             </div>
             
             <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-40">
                <div className="flex flex-col gap-1">
                   <span className="text-[10px] uppercase tracking-widest text-[#00f0ff]/60 font-pixel block">Core Process // Static</span>
                   <span className="text-white text-sm font-medium">Holographic Philosophy Core v2.04</span>
                </div>
                <div className="h-10 w-10 md:h-14 md:w-14 rounded-full border border-[#00f0ff]/20 flex items-center justify-center bg-black/60">
                   <div className="w-2 h-2 rounded-full bg-[#00f0ff]/40"></div>
                </div>
             </div>
          </Tilt>
        </div>

        {/* Right Side: Narrative Text */}
        <div className="w-full lg:w-1/2 flex flex-col gap-16">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-3d">The North Star of Intelligence</h2>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              In a world saturated with digital noise, NOVA focuses on <span className="text-white">clarity, purpose, and spatial intent.</span> We believe that intelligence shouldn't just respond; it should anticipate and coexist.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: "Empathetic Logic", desc: "Developing algorithms that understand human context, not just commands." },
              { title: "Spatial Harmony", desc: "Interfaces that respect physical space and user attention." }
            ].map((p, i) => (
              <div key={i} className="flex flex-col gap-4 p-8 border border-white/5 rounded-xl bg-white/[0.02] hover:border-[#00f0ff]/20 transition-colors">
                <span className="text-[#00f0ff] text-xl font-playfair italic">0{i+1}</span>
                <h3 className="text-xl font-medium">{p.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .preserve-3d { transform-style: preserve-3d; }
        .animate-spin-slow { animation: spin 45s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 35s linear infinite; }
        .rotate-x-45 { transform: rotateX(45deg); }

        @keyframes spin {
          from { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
          to { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
        }
      `}</style>
    </section>
  );
}
