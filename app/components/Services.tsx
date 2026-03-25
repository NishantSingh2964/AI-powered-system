'use client';
import React from 'react';

const servicesRow2 = [
  { name: 'UX/UI', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/663d027d002ef12c873eb718_Dribbble%2001%20Main-transcode.mp4' },
  { name: 'Branding', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65c90d3ca3bd01ebf44fd485_c23%20Labs%20Branding-transcode.mp4' },
  { name: 'Development', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/659b08e48861b35ea686303a_Playground%2001%20(Video)-transcode.mp4' },
];

const servicesRow3 = [
  { name: '3D', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/65c90d510ec6eacf2434b7fe_A%20Capella-transcode.mp4' },
  { name: 'Motion', video: 'https://assets-global.website-files.com/630534398d9471ade12fc55f/659b08ec359714d42ad4e45f_Playground%2002%20(Video)-transcode.mp4' },
  { name: 'Web & App', video: 'https://s3.amazonaws.com/webflow-prod-assets/630534398d9471ade12fc55f/663d03a6e2f31fd3a4a3a654_original-e35afb0e2bdc22be55ba566a9dc0c72d.mp4' },
];

const ServiceBlock = ({ name, video, isHalf = false }: { name: string, video: string, isHalf?: boolean }) => {
  return (
    <div className={`group relative ${isHalf ? 'w-full md:w-1/2' : 'w-full md:w-1/3'} aspect-square md:aspect-auto md:h-[450px] border-r border-b border-white/20 p-8 flex flex-col justify-between overflow-hidden cursor-pointer bg-black`}>
      <div className="relative z-10 w-3 h-3 rounded-full border border-white/40 group-hover:bg-white group-hover:border-white transition-colors duration-300"></div>
      
      <video 
        src={video}
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      
      <h3 className="relative z-10 text-4xl md:text-5xl font-medium tracking-tight text-white">{name}</h3>
    </div>
  );
};

export default function Services() {
  return (
    <section className="w-full bg-black pointer-events-auto mt-24 px-6 md:px-12">
      <div className="border-t border-l border-white/20 overflow-hidden w-full max-w-[1800px] mx-auto">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row w-full">
          <ServiceBlock 
            name="Art Direction" 
            video="https://assets-global.website-files.com/630534398d9471ade12fc55f/65cb7fbec819b909a662860f_IG%2001%20Post-transcode.mp4" 
            isHalf={true} 
          />
          <div className="w-full md:w-1/2 border-r border-b border-white/20 p-8 flex flex-col justify-between bg-black md:h-[450px]">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-8">Key Services</h2>
            <p className="text-2xl md:text-3xl font-medium text-white/90 leading-tight tracking-tight">
              This is what I focus on.<br />
              Additional services are available upon request.
            </p>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row w-full">
          {servicesRow2.map((s, idx) => (
            <ServiceBlock key={idx} name={s.name} video={s.video} />
          ))}
        </div>

        {/* Row 3 */}
        <div className="flex flex-col md:flex-row w-full">
          {servicesRow3.map((s, idx) => (
            <ServiceBlock key={idx} name={s.name} video={s.video} />
          ))}
        </div>
      </div>
    </section>
  );
}
