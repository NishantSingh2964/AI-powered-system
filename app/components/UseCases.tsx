'use client';
import React from 'react';
import Tilt from './Tilt';

const casesRow2 = [
  { name: 'Smart Home Control', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/663d027d002ef12c873eb718_Dribbble%2001%20Main-transcode.mp4' },
  { name: 'Industrial Automation', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65cb7fbec819b909a662860f_IG%2001%20Post-transcode.mp4' },
  { name: 'Robotics & AI Labs', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65c90d3ca3bd01ebf44fd485_c23%20Labs%20Branding-transcode.mp4' },
];

const casesRow3 = [
  { name: 'Security & Surveillance', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/659b08e48861b35ea686303a_Playground%2001%20(Video)-transcode.mp4' },
];

const UseCaseBlock = ({ 
  name, 
  video, 
  widthClass = "w-full md:w-1/3",
  alwaysShowVideo = false 
}: { 
  name: string, 
  video: string, 
  widthClass?: string,
  alwaysShowVideo?: boolean 
}) => {
  return (
    <Tilt className={`group relative ${widthClass} aspect-square md:aspect-auto md:h-[450px] border-r border-b border-white/20 p-8 flex flex-col justify-between overflow-hidden cursor-pointer bg-black`}>
      <div className="relative z-10 w-3 h-3 rounded-full border border-white/40 group-hover:bg-white group-hover:border-white transition-colors duration-300"></div>
      
      <video 
        src={video}
        autoPlay 
        muted 
        loop 
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100 ${alwaysShowVideo ? 'opacity-40 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      
      <h3 className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-white">{name}</h3>
    </Tilt>
  );
};

export default function UseCases() {
  return (
    <section className="relative w-full bg-black pointer-events-auto mt-24 px-6 md:px-12 py-24 overflow-hidden" id="use-cases">
      <div className="relative z-10 border-t border-l border-white/20 overflow-hidden w-full max-w-[1800px] mx-auto bg-black">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row w-full">
          <UseCaseBlock 
            name="Healthcare Systems" 
            video="https://assets-global.website-files.com/630534398d9471ade12fc55f/69012d139f24fed8c0c2750c_Featured%20Video-transcode.mp4" 
            widthClass="w-full md:w-1/2" 
          />
          <div className="w-full md:w-1/2 border-r border-b border-white/20 p-8 flex flex-col justify-between bg-black md:h-[450px]">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-8">Applications Across Industries</h2>
            <p className="text-xl md:text-2xl font-medium text-white/70 leading-tight tracking-tight">
              Expanding the reach of NOVA System through targeted sectoral integration.
            </p>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row w-full">
          {casesRow2.map((c, idx) => (
            <UseCaseBlock key={idx} name={c.name} video={c.video} />
          ))}
        </div>

        {/* Row 3 */}
        <div className="flex flex-col md:flex-row w-full">
          {casesRow3.map((c, idx) => (
            <UseCaseBlock key={idx} name={c.name} video={c.video} />
          ))}
          <UseCaseBlock 
             name="Logistics & Supply Chain" 
             video="https://assets-global.website-files.com/630534398d9471ade12fc55f/65cb7fbec819b909a662860f_IG%2001%20Post-transcode.mp4" 
             widthClass="w-full md:w-2/3" 
             alwaysShowVideo={false}
          />
        </div>
      </div>
    </section>
  );
}
