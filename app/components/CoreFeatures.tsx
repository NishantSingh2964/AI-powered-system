'use client';
import React from 'react';

const features = [
  { 
    name: 'AI Intelligence', 
    desc: 'Advanced natural language processing enables real-time conversation, decision-making, and intelligent automation.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65cb7fbec819b909a662860f_IG%2001%20Post-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/69a5e524807d0ce4d562d790_FB-Cover%20Website.avif'
  },
  { 
    name: '3D Interface', 
    desc: 'Interact with digital environments in three dimensions—navigate, control, and explore like never before.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/663d027d002ef12c873eb718_Dribbble%2001%20Main-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/69a5e5ba3c47bd2d92186416_amrit-palace-cover.png'
  },
  { 
    name: 'Hardware Integration', 
    desc: 'Seamlessly connect with physical devices and sensors for a unified system experience.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65c90d3ca3bd01ebf44fd485_c23%20Labs%20Branding-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/688ab7613c2ac6a3c21672ee_Cover%20behance-min.avif'
  },
  { 
    name: 'Real-Time Processing', 
    desc: 'Instant feedback and ultra-fast computation for smooth and responsive interaction.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/659b08e48861b35ea686303a_Playground%2001%20(Video)-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/6862e6fa9d4b43215b280a9d_ht-lemma-cover-min.avif'
  },
  { 
    name: 'Neural Connectivity', 
    desc: 'Deep integration with biometric and neural sensors for intuitive system control.',
    video: 'https://assets-global.website-files.com/63af5395359373757534d22a%2F682223b08b54f684226b5236_Oxi%20Instruments%20Web-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/68222724d588da7ff9bbfb13_cover-oxi-web.avif'
  },
  { 
    name: 'Adaptive Environments', 
    desc: 'Dynamic UI reflow that scales and pivots based on your spatial orientation.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f%2F67c4d16a48c0b0cfd87cc37d_Dribbble%20Post%2001%20%284%29-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/67c4d03e3b53ebcc8ebf9b73_Cover-Lemma-min.avif'
  },
  { 
    name: 'Predictive Analytics', 
    desc: 'Anticipates user intent through historical data patterns and real-time context.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f%2F6745b7c32e1c64e8087d8d74_Home%20Desktop%20%281%29-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/6745b9ce7be268a67c55bae5_Lemma%20Cover-min.avif'
  },
  { 
    name: 'Cloud-Edge Hybrid', 
    desc: 'Ultra-low latency processing balancing local power with global cloud intelligence.',
    video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f%2F66f1f21bc1254d934ad00984_hover_monolith_studio%20%281%29-transcode.mp4',
    img: 'https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/66f1efe8f433503f9905e4d1_cover_monolith.avif'
  },
];

import Tilt from './Tilt';

export default function CoreFeatures() {
  return (
    <section className="w-full bg-black py-24 px-6 md:px-12 pointer-events-auto" id="capabilities">
      <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-8 items-start relative max-w-[1800px] mx-auto">
        
        {/* Left Side: Features Grid */}
        <div className="w-full lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, idx) => (
            <Tilt key={idx} className="group relative flex flex-col gap-4 cursor-pointer">
              <div className="relative w-full aspect-[4/5] bg-[#111] overflow-hidden rounded-xl">
                <img 
                  src={feature.img} 
                  alt={feature.name} 
                  className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <video 
                  src={feature.video}
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 z-20">
                  <div className="w-3 h-3 rounded-full border border-white/40 group-hover:bg-[#00f0ff] group-hover:border-[#00f0ff] group-hover:shadow-[0_0_15px_#00f0ff] transition-all duration-300"></div>
                </div>
              </div>
              
              <div className="px-2">
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-[#00f0ff] transition-colors">{feature.name}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-light">{feature.desc}</p>
              </div>
            </Tilt>
          ))}
        </div>

        {/* Right Side: Sticky Text */}
        <div className="w-full lg:w-[45%] lg:sticky lg:top-40 flex flex-col gap-12 lg:pl-16 pt-8">
          <div className="flex flex-col gap-8">
            <h2 className="text-[3.5rem] md:text-7xl lg:text-[6rem] leading-[0.9] tracking-tighter text-3d">
              <div>A <span className="font-playfair italic">U</span>nified</div>
              <div>AI + <span className="font-pixel text-[0.8em] font-normal tracking-wide text-[#00f0ff]">3D</span></div>
              <div className="text-[0.6em] tracking-normal mt-4">Interaction Platform</div>
            </h2>
            <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed max-w-lg">
              This platform redefines how humans interact with technology. By combining artificial intelligence with immersive 3D environments, we create an interface that feels less like software—and more like <span className="text-white font-medium">a living system</span>.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
            {[
              { title: "Real-time AI", desc: "Instant cognitive processing native link." },
              { title: "Spatial 3D", desc: "Dynamic interaction across Z-axis." },
              { title: "Hardware", desc: "Boundless leakage physical endpoints." },
              { title: "Adaptive", desc: "Evolves recognizing usage patterns." }
            ].map((point, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-[#00f0ff] font-pixel">0{idx + 1}</span>
                <span className="text-lg font-medium text-white">{point.title}</span>
                <span className="text-sm text-white/40">{point.desc}</span>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
