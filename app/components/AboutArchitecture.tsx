'use client';
import React from 'react';
import Tilt from './Tilt';

const TelemetryRing = ({ size = "h-20 w-20", speed = "animate-spin-slow", color = "border-[#00f0ff]/20" }) => (
  <div className={`relative ${size} rounded-full border ${color} ${speed} flex items-center justify-center`}>
    <div className="absolute inset-2 rounded-full border border-white/5 border-t-[#00f0ff]/40"></div>
    <div className="w-1 h-1 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]"></div>
  </div>
);

const DataBar = ({ progress = 60 }) => (
  <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
    <div
      className="h-full bg-gradient-to-r from-[#00f0ff]/20 to-[#00f0ff] shadow-[0_0_10px_#00f0ff]"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

const TechCard = ({
  layer,
  title,
  desc,
  offset = "0px",
  zIndex = 10,
  opacity = "opacity-100",
  specs = []
}: {
  layer: string,
  title: string,
  desc: string,
  offset?: string,
  zIndex?: number,
  opacity?: string,
  specs?: string[]
}) => (
  <Tilt
    className={`w-full max-w-2xl p-8 md:p-12 border border-[#00f0ff]/20 rounded-2xl bg-[#080808]/90 backdrop-blur-xl group ${opacity} shadow-[0_0_30px_rgba(0,240,255,0.05)] overflow-hidden transform-gpu`}
    style={{
      transform: `translateX(${offset}) translateZ(${zIndex * 20}px)`,
      zIndex
    }}
  >
    {/* High-Visibility Permanent Glass Reflection (Stripe) */}
    <div className="absolute inset-0 pointer-events-none z-0">
      <div 
        className="absolute inset-0 opacity-80"
        style={{
          background: 'linear-gradient(115deg, transparent 0%, transparent 42%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.4) 52%, transparent 58%, transparent 100%)',
          transform: 'scale(2) translateX(-10%)',
        }}
      ></div>
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#00f0ff]/5 to-white/5 opacity-50"></div>
    </div>

    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-10">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[#00f0ff] text-[10px] font-pixel tracking-widest uppercase">{layer}</span>
          <div className="h-px flex-1 bg-[#00f0ff]/30"></div>
        </div>
        <h3 className="text-3xl md:text-4xl font-medium mb-4 tracking-tight text-3d">{title}</h3>
        <p className="text-sm text-white/50 leading-relaxed mb-8 max-w-md">{desc}</p>

        <div className="grid grid-cols-2 gap-4">
          {specs.map((spec, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[9px] uppercase tracking-tighter text-[#00f0ff]/40 font-pixel">Metric_0{i + 1}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/70">{spec}</span>
                <DataBar progress={40 + (i * 20)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:flex flex-col items-center gap-6">
        <TelemetryRing size="h-24 w-24" />
        <div className="flex flex-col items-center gap-1">
          <div className="w-1 h-1 bg-[#00f0ff] rounded-full shadow-[0_0_10px_#00f0ff]"></div>
          <div className="w-px h-12 bg-gradient-to-b from-[#00f0ff] to-transparent"></div>
        </div>
      </div>
    </div>
  </Tilt>
);

export default function AboutArchitecture() {
  return (
    <section className="w-full bg-black py-40 px-6 md:px-12 relative overflow-hidden" id="architecture">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00f0ff]/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1700px] mx-auto relative z-10">
        <div className="text-center mb-32 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 text-3d">System Architecture</h2>
          <p className="text-white/40 text-lg font-light leading-relaxed">
            An integrated ecosystem designed for spatial cognition. We've evolved from flat interfaces into a multi-layered interactive stack.
          </p>
        </div>

        <div className="flex flex-col items-center gap-16 md:gap-24 perspective-3000 py-20">

          <TechCard
            layer="Layer 03 // Interaction"
            title="Fluid UX Engine"
            desc="Proprietary 3D rendering pipeline for zero-latency spatial feedback."
            zIndex={30}
            offset="-30px"
            specs={["Latency < 2ms", "Hz Refresh: 240+"]}
          />

          <TechCard
            layer="Layer 02 // Cognition"
            title="Neural Processor"
            desc="Distributed AI core providing real-time intent recognition and context."
            zIndex={20}
            offset="30px"
            opacity="opacity-80"
            specs={["TFLOPS: 420.5", "Neural Nodes: 12k"]}
          />

          <TechCard
            layer="Layer 01 // Physical"
            title="Sensing Grid"
            desc="Multimodal sensor array integrating voice, vision, and haptic telemetry."
            zIndex={10}
            offset="-10px"
            opacity="opacity-60"
            specs={["Sensor Density Index: 0.98", "MTBF: 120k Hours"]}
          />

          {/* Dynamic Background Connecting Line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#00f0ff]/20 to-transparent -translate-x-1/2 z-0 hidden md:block">
            <div className="absolute top-0 w-full h-20 bg-[#00f0ff] animate-move-down shadow-[0_0_15px_#00f0ff]"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-3000 { perspective: 3000px; transform-style: preserve-3d; }
        .animate-spin-slow { animation: spin 20s linear infinite; }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes move-down {
          0% { top: -100px; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-move-down {
          animation: move-down 5s linear infinite;
        }
      `}</style>
    </section>
  );
}
