'use client';
import React from 'react';
import Tilt from './Tilt';

const processSteps = [
  { 
    title: "Cognitive Input", 
    date: "Aura // Protocol 01", 
    video: "https://assets-global.website-files.com/630534398d9471ade12fc55f/65cb7fbec819b909a662860f_IG%2001%20Post-transcode.mp4",
    isLarge: false
  },
  { 
    title: "Neural Synergy", 
    date: "Core // Phase 02", 
    video: "https://assets-global.website-files.com/630534398d9471ade12fc55f/69012d139f24fed8c0c2750c_Featured%20Video-transcode.mp4",
    isLarge: true
  },
  { 
    title: "Spatial Output", 
    date: "Render // Level 03", 
    video: "https://assets-global.website-files.com/630534398d9471ade12fc55f/65c90d3ca3bd01ebf44fd485_c23%20Labs%20Branding-transcode.mp4",
    isLarge: false
  },
];

const ProcessCard = ({ step }: { step: any }) => (
  <Tilt className={`flex flex-col gap-6 cursor-pointer group ${step.isLarge ? 'w-full md:w-[45%]' : 'w-full md:w-[25%]'}`}>
    <div className="flex flex-col gap-1.5">
      <h3 className="text-xl md:text-3xl font-medium tracking-tight text-white group-hover:text-[#00f0ff] transition-colors">{step.title}</h3>
      <p className="text-sm text-white/40 font-light tracking-wide">{step.date}</p>
    </div>
    
    <div className={`relative w-full overflow-hidden bg-[#080808] ${step.isLarge ? 'aspect-[3/4] md:h-[550px]' : 'aspect-[3/4] md:h-[350px]'}`}>
      <video 
        src={step.video}
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
    </div>
  </Tilt>
);

export default function SystemFlow() {
  return (
    <section className="w-full bg-black py-32 px-6 md:px-12 pointer-events-auto" id="system">
      <div className="max-w-[1700px] mx-auto">
        
        {/* Main Heading styled like 'Exhibitions' */}
        <div className="mb-16">
           <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-medium tracking-tighter text-white select-none capitalize">
             Main Process
           </h2>
        </div>

        {/* 3-Column Exhibition Layout */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-8">
           {processSteps.map((step, idx) => (
             <ProcessCard key={idx} step={step} />
           ))}
        </div>
      </div>
    </section>
  );
}
