'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const commands = [
   { id: "SYSTEM", text: "“Show system flow”", x: -25, y: -35, delay: "0.1s" },
   { id: "CAP_SECTOR", text: "“Open capabilities”", x: 30, y: -20, delay: "0.2s" },
   { id: "USE_CASES", text: "“View industrial cases”", x: -20, y: 30, delay: "0.3s" },
   { id: "ACCESS", text: "“Request system access”", x: 25, y: 40, delay: "0.4s" }
];

interface ChatMessage {
   role: 'user' | 'ai';
   text: string;
}

import { useVoiceAssistant } from '../hooks/useVoiceAssistant';

export default function VoiceInteraction() {
  const { 
    phase, 
    transcript, 
    response, 
    history, 
    isTyping, 
    error,
    toggleAssistant 
  } = useVoiceAssistant();

  const [hovered, setHovered] = useState<string | null>(null);
  const router = useRouter();

  const toggleAI = () => {
    toggleAssistant();
  };

   return (
      <section className="w-full bg-black py-48 px-6 md:px-12 pointer-events-auto overflow-hidden relative" id="voice">
         {/* Background Holographic Grid */}
         <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
         <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>

         <div className="flex flex-col lg:flex-row gap-24 items-center relative max-w-[1700px] mx-auto z-10">

            {/* Left Side: Interactive 3D Core Trigger */}
            <div
               className="w-full lg:w-1/2 relative aspect-square flex items-center justify-center cursor-pointer group z-50 pointer-events-auto"
               onClick={toggleAI}
            >
               {/* Neural Glow Sphere */}
               <div className={`absolute w-[140%] h-[140%] bg-gradient-conic from-[#00f0ff]/10 via-transparent to-[#00f0ff]/5 rounded-full blur-[150px] transition-all duration-1000 ${phase === 'LISTENING' ? 'opacity-100 scale-110' : 'opacity-40 scale-100'} animate-pulse pointer-events-none`}></div>

               <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] [perspective:1200px] pointer-events-none">

                  {/* The Octahedron */}
                  <div className="absolute inset-0 flex items-center justify-center animate-[spin_30s_linear_infinite] transform-style-3d pointer-events-none">
                     {[...Array(8)].map((_, i) => (
                        <div
                           key={i}
                           className={`absolute w-40 h-40 md:w-64 md:h-64 border transition-all duration-1000 ${phase === 'LISTENING' ? 'border-[#00f0ff] bg-[#00f0ff]/10' : 'border-[#00f0ff]/30 bg-[#00f0ff]/5'} backdrop-blur-md pointer-events-none`}
                           style={{
                              transform: `rotateY(${i * 45}deg) rotateX(45deg) translateZ(120px)`,
                              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
                           }}
                        >
                           <div className="absolute inset-0 bg-gradient-to-t from-[#00f0ff]/20 to-transparent opacity-50 pointer-events-none"></div>
                        </div>
                     ))}
                  </div>

                  {/* Orbiting Scanning Rings */}
                  <div className={`absolute inset-[-40px] rounded-full border border-[#00f0ff]/20 animate-[spin_12s_linear_infinite] [transform:rotateX(75deg)] ${phase === 'LISTENING' ? 'opacity-100 border-[#00f0ff]' : 'opacity-40'} pointer-events-none`}></div>
                  <div className={`absolute inset-[-60px] rounded-full border border-[#00f0ff]/10 animate-[spin_18s_linear_infinite_reverse] [transform:rotateX(-75deg)_rotateY(30deg)] ${phase === 'LISTENING' ? 'opacity-80 border-[#00f0ff]' : 'opacity-20'} pointer-events-none`}></div>

                  {/* Central Energy Core */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className={`w-16 h-16 md:w-24 md:h-24 bg-white rounded-full transition-all duration-700 ${phase === 'LISTENING' ? 'shadow-[0_0_100px_#fff,0_0_150px_#00f0ff] scale-110' : 'shadow-[0_0_60px_#fff,0_0_80px_#00f0ff] scale-100'} animate-pulse z-20`}></div>
                     <div className="absolute w-1 h-[200%] bg-gradient-to-b from-transparent via-[#00f0ff] to-transparent opacity-20 animate-pulse"></div>
                  </div>

                  {/* Hint overlay */}
                  {phase === 'IDLE' && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-[10px] font-pixel text-[#00f0ff] uppercase tracking-widest animate-pulse mt-48">Tap to Link</span>
                     </div>
                  )}
               </div>
            </div>

            {/* Right Side: Identity & Terminal UI */}
            <div className="w-full lg:w-1/2 flex flex-col gap-12 lg:pl-12">
               <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                     <div className="h-[1px] w-12 bg-[#00f0ff]"></div>
                     <span className="text-xs uppercase tracking-widest text-[#00f0ff] font-pixel">
                        {phase === 'IDLE' ? 'Neural Handshake' : 'Nova Assistant // Active'}
                     </span>
                  </div>

                  <h2 className="text-5xl md:text-7xl lg:text-[7rem] leading-[0.85] tracking-tighter">
                     Cognitive <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-white to-white italic font-playfair pr-4">Input</span>
                  </h2>

                  <p className="text-xl text-white/40 font-light max-w-lg leading-relaxed mt-6">
                     Establish a direct neural handshake. Your voice and spatial coordinates govern the environment with zero latency.
                  </p>
               </div>

               {/* Main Terminal Box */}
               <div
                  className="relative mt-8 min-h-[350px] p-8 border border-white/5 bg-[#050505]/80 backdrop-blur-xl rounded-3xl overflow-hidden group cursor-pointer transition-all hover:border-[#00f0ff]/20"
                  onClick={toggleAI}
               >
                  {/* Diagnostic Bar */}
                  <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center border-b border-white/5 bg-white/[0.02]">
                     <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${phase === 'LISTENING' ? 'bg-red-500 animate-pulse' : 'bg-[#00f0ff]'} `}></div>
                        <span className="text-[8px] font-pixel text-white/40 uppercase tracking-widest">
                           {phase === 'IDLE' ? 'Ready for Uplink' : `Phase // ${phase}`}
                        </span>
                     </div>
                     <span className="text-[8px] font-pixel text-white/20">Uptime: 247.92h</span>
                  </div>

                  {/* Content Area */}
                  <div className="mt-8 flex flex-col gap-6 h-full justify-center">

                     {phase === 'IDLE' && (
                        <div className="space-y-4 animate-in fade-in duration-700">
                           <p className="text-sm text-white/50 leading-relaxed font-light">
                              "Hello, I am NOVA. Your intelligent interface. Activate the neural core to begin spatial navigation."
                           </p>
                           <div className="grid grid-cols-2 gap-3 mt-4">
                              {commands.map(cmd => (
                                 <div key={cmd.id} className="text-[10px] text-white/30 font-pixel uppercase tracking-tighter p-2 border border-white/5 rounded-lg hover:border-[#00f0ff]/40 transition-all cursor-crosshair">
                                    &gt; {cmd.text}
                                 </div>
                              ))}
                           </div>
                        </div>
                     )}

                     {phase === 'BOOT' && (
                        <div className="font-pixel text-[10px] text-[#00f0ff] opacity-60 leading-loose">
                           <div className="animate-typing-slow">
                              &gt; INITIALIZING NEURAL_LINK_V2.0...<br />
                              &gt; SYNCING VOICE RECOGNITION...<br />
                              &gt; ANALYZING SPATIAL COORDINATES...<br />
                              &gt; CORE UPLINK STATUS: STABLE<br />
                              &gt; LISTENING MODE: ENGAGED
                           </div>
                        </div>
                     )}

                     {phase === 'LISTENING' && (
                        <div className="text-center space-y-4 py-8">
                           <div className="text-[#00f0ff] font-pixel text-xs tracking-widest uppercase opacity-40">Listening...</div>
                           <h3 className="text-2xl md:text-3xl font-light text-white animate-pulse">
                              {transcript || "“Move to Atlas Sector”"}
                           </h3>
                        </div>
                     )}

                     {phase === 'DIALOGUE' && (
                        <div className="space-y-4">
                           <p className="text-xs text-white/30 italic">"{transcript}"</p>
                           <div className="h-[2px] w-12 bg-[#00f0ff]/40"></div>
                           <p className="text-xl md:text-2xl text-white font-medium leading-tight">
                              {isTyping ? "..." : response}
                           </p>
                        </div>
                     )}

                     {phase === 'ERROR' && (
                        <div className="space-y-4 transition-all duration-500 text-red-400">
                           <h2 className="text-xl font-medium">Link Disturbance</h2>
                           <p className="text-sm opacity-80 font-light">Sorry, some disturbance occurred. Neural link interrupted.</p>
                           <div className="p-2 border border-red-500/20 bg-red-500/5 rounded">
                                <span className="text-[10px] font-pixel opacity-50 uppercase tracking-widest">Error_Code: // {error || "Unknown"}</span>
                           </div>
                           <button
                              onClick={toggleAI}
                              className="mt-4 px-6 py-2 border border-red-500/30 rounded-full hover:bg-red-500/10 text-xs transition-all uppercase font-pixel tracking-widest"
                           >
                              Retry Uplink
                           </button>
                        </div>
                     )}
                  </div>

                  {/* Small History Log at Bottom */}
                  {(history.length > 0 && phase === 'IDLE') && (
                     <div className="absolute bottom-6 left-8 right-8 border-t border-white/5 pt-4">
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-[8px] font-pixel text-white/20 uppercase tracking-widest">Recent Logs</span>
                           <span className="text-[8px] font-pixel text-[#00f0ff]/40">v2.09</span>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                           {history.slice(-3).map((log, i) => (
                              <div key={i} className="text-[9px] text-white/30 whitespace-nowrap bg-white/[0.02] px-2 py-1 rounded-md border border-white/5">
                                 {log.text.substring(0, 15)}...
                              </div>
                           ))}
                        </div>
                     </div>
                  )}

                  {/* Scanning Line overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/10 to-transparent h-12 w-full animate-scan pointer-events-none ${phase === 'LISTENING' ? 'opacity-100' : 'opacity-20'}`}></div>
               </div>
            </div>

         </div>

         <style jsx>{`
        .transform-style-3d { transform-style: preserve-3d; }
        @keyframes scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(400%); } }
        .animate-scan { animation: scan 3s linear infinite; }
        .bg-gradient-conic { background: conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops)); }
        @keyframes typing { from { height: 0; } to { height: 100%; } }
        .animate-typing-slow { overflow: hidden; animation: typing 2s steps(40, end); }
      `}</style>
      </section>
   );
}
