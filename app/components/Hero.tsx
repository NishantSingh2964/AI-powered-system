import Link from 'next/link';
import HeroAssistant from './HeroAssistant';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 opacity-70">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full"
        >
          {/* Abstract AI/particle-esque video to set the mood */}
          <source src="https://assets-global.website-files.com/630534398d9471ade12fc55f/663cfb7a4654ce01022b82c7_Erarta%20Preview-transcode.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pointer-events-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-[5.5rem] font-medium tracking-tighter leading-[1.05] max-w-5xl mb-8 select-none">
          <span className="font-playfair italic text-3d">E</span>xperience the <span className="font-playfair italic text-3d">F</span>uture of<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#00f0ff]" data-text="Intelligent Interfaces">Intelligent Interfaces</span>
        </h1>
        <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light mb-12">
          A next-generation AI-powered system that blends software and hardware into a seamless 3D interactive experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <Link href="#access" className="neon-border bg-white/5 backdrop-blur-md px-8 py-4 rounded-lg flex items-center justify-center min-w-[200px] group">
            <span className="text-sm tracking-widest uppercase font-semibold group-hover:text-[#00f0ff] transition-colors">Enter System</span>
          </Link>
          <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center bg-white/5 backdrop-blur-sm group-hover:border-white">
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1"></div>
            </div>
            <span className="text-sm tracking-widest uppercase text-white/80">Watch Demo</span>
          </button>
        </div>
      </div>

    </section>
  );
}
