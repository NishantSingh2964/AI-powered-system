'use client';
import Link from 'next/link';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black text-white pointer-events-auto mt-24 border-t border-white/10" id="access">
      {/* Final CTA Banner */}
      <Link href="#access" className="block w-full text-center py-32 md:py-40 hover:bg-[#00f0ff]/5 transition-colors border-b border-white/10 group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#00f0ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <h2 className="relative z-10 text-4xl md:text-6xl lg:text-8xl tracking-tighter font-medium text-white/40 group-hover:text-[#00f0ff] transition-colors duration-500 px-6">
          <span className="font-playfair italic">S</span>tep Into the <span className="font-playfair italic">F</span>uture of<br/>
          <span className="font-pixel text-white uppercase tracking-widest text-[0.4em] lg:text-[0.4em] mt-8 block">Interaction</span>
        </h2>
      </Link>
      
      {/* Links & Newsletter */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-12 py-24 max-w-[1800px] mx-auto">
        <div className="flex flex-col gap-6">
          <h4 className="font-pixel text-[#00f0ff] text-xs uppercase tracking-widest">Menu</h4>
          <nav className="flex flex-col gap-3 text-lg font-medium text-white/50">
            <Link href="#system" className="hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">System Overview</Link>
            <Link href="#capabilities" className="hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Core Capabilities</Link>
            <Link href="#voice" className="hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Voice UI</Link>
            <Link href="#flow" className="hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Operations Flow</Link>
            <Link href="#use-cases" className="hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Use Cases</Link>
          </nav>
        </div>
        
        <div className="flex flex-col gap-6">
          <h4 className="font-pixel text-[#00f0ff] text-xs uppercase tracking-widest">Connect</h4>
          <nav className="flex flex-col gap-3 text-lg font-medium text-white/50">
            <button className="text-left hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Request Demo</button>
            <button className="text-left hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Enterprise Access</button>
            <button className="text-left hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">API Documentation</button>
            <button className="text-left hover:text-[#00f0ff] transition-colors hover:translate-x-1 duration-300">Contact Us</button>
          </nav>
        </div>

        <div className="flex flex-col gap-6 md:col-span-2">
           <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_red]"></div>
             <h4 className="font-pixel text-[#00f0ff] text-xs uppercase tracking-widest">Establish Link</h4>
           </div>
          <p className="text-xl text-white/70 max-w-md tracking-tight font-light mt-2">Initialize handshake procedure for system updates and early beta access protocols.</p>
          <form className="flex w-full max-w-md border-b border-white/30 hover:border-[#00f0ff] transition-colors pb-4 mt-8 group">
            <input 
              type="email" 
              placeholder="Inject email identifier..." 
              className="bg-transparent text-white text-lg w-full outline-none placeholder:text-white/30 font-mono transition-colors"
              required
            />
            <button type="submit" className="uppercase text-xs tracking-widest text-[#00f0ff] hover:text-white transition-colors shrink-0 font-pixel">
              Execute
            </button>
          </form>
        </div>
      </div>
      
      {/* Copyright Line */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-8 text-[10px] text-white/40 uppercase tracking-widest border-t border-white/10 max-w-[1800px] mx-auto font-pixel">
        <button onClick={scrollToTop} className="hover:text-[#00f0ff] transition-colors mb-4 md:mb-0 flex items-center gap-2">
          Terminate Scroll sequence
        </button>
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-center">
          <span>Global Datacenter Grid</span>
          <span>&copy;2026 NOVA System . AI</span>
        </div>
      </div>
    </footer>
  );
}
