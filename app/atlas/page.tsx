'use client';
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AtlasPage() {
  return (
    <main className="min-h-screen bg-black overflow-hidden relative">
      <Header />
      
      {/* Sector Background */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.05)_0%,transparent_70%)]"></div>
         {/* Animated Grid lines */}
         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
      </div>

      <div className="relative z-10 pt-40 px-6 max-w-[1700px] mx-auto text-center h-screen flex flex-col items-center justify-center">
         <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-1000">
            <span className="text-[#00f0ff] font-pixel tracking-[0.5em] uppercase text-xs">Sector 07 // Atlas Map</span>
            <h1 className="text-6xl md:text-9xl font-medium tracking-tighter text-3d mb-8 uppercase">Atlas Sector</h1>
            <p className="max-w-xl text-white/40 text-lg font-light leading-relaxed">
               Welcome to the multidimensional navigational sector. This area provides spatial coordinates for the entire NOVA ecosystem.
            </p>

            {/* Holographic Map Proxy */}
            <div className="mt-20 relative w-64 h-64 flex items-center justify-center">
               <div className="absolute inset-0 border border-[#00f0ff]/20 rounded-full animate-spin-slow"></div>
               <div className="absolute inset-8 border border-[#00f0ff]/40 rounded-full animate-spin-reverse"></div>
               <div className="w-4 h-4 rounded-full bg-[#00f0ff] shadow-[0_0_30px_#00f0ff] animate-pulse"></div>
            </div>
         </div>
      </div>

      <Footer />

      <style jsx>{`
        .animate-spin-slow { animation: spin 40s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 30s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      `}</style>
    </main>
  );
}
