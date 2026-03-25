'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Europe/Belgrade', hour12: true, hour: '2-digit', minute: '2-digit' } as const;
      const formatted = new Date().toLocaleTimeString('en-US', options);
      setTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white px-6 py-6 flex justify-between items-center text-sm md:text-base tracking-wide pointer-events-auto">
      <Link href="/" className="font-medium hover:text-[#00f0ff] transition-colors flex items-center">
        <span className="font-pixel text-xl mr-2">NOVA</span>System
      </Link>

      <div className="hidden md:flex flex-1 justify-center items-center gap-12">
        <div className="text-gray-300">
          {time ? (
            <>
              {time.split(':')[0]}
              <span className="blink">:</span>
              {time.split(':')[1]} SYS
            </>
          ) : 'Booting...'}
        </div>
        <a href="mailto:access@novasystem.ai" className="hover:text-[#00f0ff] transition-colors hidden lg:block uppercase text-xs tracking-widest font-pixel">
          access@novasystem.ai
        </a>
        <nav className="flex items-center gap-8">
          {['About', 'System', 'Capabilities', 'Use Cases', 'Access'].map(item => (
            <Link key={item} href={item === 'About' ? '/about' : `/#${item.toLowerCase().replace(' ', '-')}`} className="group relative">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00f0ff] transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Link href="#access" className="hidden md:flex items-center gap-2 group">
          Terminal
          <svg className="w-4 h-4 transform group-hover:rotate-90 transition-transform text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Link>
        <button className="md:hidden uppercase text-xs tracking-widest font-pixel">Menu</button>
      </div>
    </header>
  );
}
