export default function Exhibitions() {
  return (
    <section className="w-full bg-black py-24 px-6 md:px-12 pointer-events-auto">
      <div className="mb-12 border-b border-white/20 pb-8">
        <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight">
          <span className="font-playfair italic">E</span>xhibitions
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Exhibition 1 */}
        <div className="relative group w-full aspect-[4/5] overflow-hidden rounded-2xl flex flex-col justify-end p-6 cursor-pointer">
           <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
             <source src="https://assets-global.website-files.com/630534398d9471ade12fc55f/663cfb7a4654ce01022b82c7_Erarta%20Preview-transcode.mp4" type="video/mp4"/>
           </video>
           <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>
           <div className="relative z-10 text-white w-full flex justify-between items-end transform group-hover:-translate-y-2 transition-transform duration-500">
             <h3 className="text-3xl font-medium tracking-tight">Humanity</h3>
             <p className="text-xs text-gray-300 uppercase tracking-widest font-medium">Dec 2023</p>
           </div>
        </div>

        {/* Exhibition 2 */}
        <div className="relative group w-full aspect-[4/5] overflow-hidden rounded-2xl flex flex-col justify-end p-6 cursor-pointer">
           <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
             <source src="https://assets-global.website-files.com/630534398d9471ade12fc55f/663cfb86e2a63e8490ca67bf_NFT%20Paris%20Preview-transcode.mp4" type="video/mp4"/>
           </video>
           <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>
           <div className="relative z-10 text-white w-full flex justify-between items-end transform group-hover:-translate-y-2 transition-transform duration-500">
             <h3 className="text-3xl font-medium tracking-tight">NFT Paris</h3>
             <p className="text-xs text-gray-300 uppercase tracking-widest font-medium">Feb 2024</p>
           </div>
        </div>

        {/* Exhibition 3 */}
        <div className="relative group w-full aspect-[4/5] overflow-hidden rounded-2xl flex flex-col justify-end p-6 cursor-pointer">
           <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
             <source src="https://assets-global.website-files.com/630534398d9471ade12fc55f/663cfb92e757890c9cf7cdde_Toda%20Dubai%20Preview-transcode.mp4" type="video/mp4"/>
           </video>
           <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>
           <div className="relative z-10 text-white w-full flex justify-between items-end transform group-hover:-translate-y-2 transition-transform duration-500">
             <h3 className="text-3xl font-medium tracking-tight">Femme Futura</h3>
             <p className="text-xs text-gray-300 uppercase tracking-widest font-medium">Apr 2024</p>
           </div>
        </div>
      </div>
    </section>
  );
}
