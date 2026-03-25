import FloatingParticles from './FloatingParticles';

export default function AboutHero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Layers Container */}
      <div className="absolute inset-0 z-0">
        {/* 1. Base Video Layer */}
        <div className="absolute inset-0 opacity-40 mix-blend-screen">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="object-cover w-full h-full scale-110"
          >
            <source src="https://assets-global.website-files.com/630534398d9471ade12fc55f/65e9c606560960579e2be855_Bento%20Box-transcode.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 2. Floating 3D Particles - Forced Visibility */}
        <div className="absolute inset-0 z-10 opacity-60">
           <FloatingParticles />
        </div>

        {/* 3. Intense 'Aura' Gradients & Energy Core */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.2)_0%,transparent_60%)] animate-pulse-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00f0ff]/10 blur-[100px] rounded-full animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-90" />
        </div>

        {/* 4. Holographic HUD Elements (Scanners/Grids) */}
        <div className="absolute inset-0 z-25 opacity-20 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#00f0ff]/10 rounded-full animate-spin-slow"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#00f0ff]/5 rounded-full animate-spin-reverse"></div>
           {/* Coordinate Grid */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"></div>
        </div>

        {/* 5. Kinetic Light Streaks */}
        <div className="absolute inset-0 z-30 overflow-hidden pointer-events-none opacity-40">
           <div className="absolute top-1/4 h-px w-64 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent animate-streak-1"></div>
           <div className="absolute top-1/2 h-px w-96 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent animate-streak-2"></div>
           <div className="absolute top-3/4 h-px w-48 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent animate-streak-3"></div>
        </div>
      </div>

      {/* 6. High-End Diagonal Accent Line - Brightened */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 overflow-hidden">
         <div className="w-[150%] h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff]/60 to-transparent rotate-[35deg] transform-gpu shadow-[0_0_30px_#00f0ff]"></div>
      </div>

      <div className="relative z-40 text-center px-6">
        <div className="flex items-center justify-center gap-4 mb-8">
           <div className="h-[1px] w-12 bg-[#00f0ff]"></div>
           <span className="text-sm uppercase tracking-[0.3em] text-[#00f0ff] font-pixel">The Odyssey</span>
           <div className="h-[1px] w-12 bg-[#00f0ff]"></div>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-medium tracking-tighter leading-none mb-12 select-none">
          <span className="text-3d block">Transcending</span>
          <span className="font-playfair italic text-3d block mt-4">Interaction</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
          Northern Vision (NOVA) was born from a singular goal: to erase the barrier between digital intelligence and physical experience.
        </p>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
         <div className="w-[1px] h-12 bg-gradient-to-b from-[#00f0ff] to-transparent"></div>
      </div>
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.8; }
        }
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes streak {
          0% { left: -100%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 200%; opacity: 0; }
        }
        .animate-pulse-slow { animation: pulse-slow 10s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 30s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 20s linear infinite; }
        .animate-streak-1 { animation: streak 4s linear infinite; }
        .animate-streak-2 { animation: streak 6s linear infinite; delay: 1s; }
        .animate-streak-3 { animation: streak 5s linear infinite; delay: 2s; }
      `}</style>
    </section>
  );
}
