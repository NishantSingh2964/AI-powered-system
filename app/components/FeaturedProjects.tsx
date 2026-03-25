'use client';

const projects = [
  {
    name: "Frequency Breathwork",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/69a5e524807d0ce4d562d790_FB-Cover%20Website.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F69403b667923b695af7fb435_Dribbble%20%28Launch%20Day%29_mp4.mp4",
  },
  {
    name: "Amrit Palace",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/69a5e5ba3c47bd2d92186416_amrit-palace-cover.png",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F69012d139f24fed8c0c2750c_Featured%20Video-transcode.mp4",
  },
  {
    name: "MyHealthPrac",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/688ab7613c2ac6a3c21672ee_Cover%20behance-min.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F688ab789edbb935d19fa8125_Home%20Motion-transcode.mp4",
  },
  {
    name: "Hungry Tiger",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/6862e6fa9d4b43215b280a9d_ht-lemma-cover-min.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F6862e739c962909fb847078f_Dribbble%20Post%2002-transcode.mp4",
  },
  {
    name: "OXI Instruments",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/68222724d588da7ff9bbfb13_cover-oxi-web.avif",
    hoverVideo: "https://cdn.prod.website-files.com/63af5395359373757534d22a%2F682223b08b54f684226b5236_Oxi%20Instruments%20Web-transcode.mp4",
  },
  {
    name: "The Banshies",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/67c4d03e3b53ebcc8ebf9b73_Cover-Lemma-min.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F67c4d16a48c0b0cfd87cc37d_Dribbble%20Post%2001%20%284%29-transcode.mp4",
  },
  {
    name: "Q Refinish",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/6745b9ce7be268a67c55bae5_Lemma%20Cover-min.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F6745b7c32e1c64e8087d8d74_Home%20Desktop%20%281%29-transcode.mp4",
  },
  {
    name: "Monolith Studio",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/66f1efe8f433503f9905e4d1_cover_monolith.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F66f1f21bc1254d934ad00984_hover_monolith_studio%20%281%29-transcode.mp4",
  },
  {
    name: "Le Flair Studios",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/66a8071e4356254d61fb28a4_le-flair-studios-cover.avif",
    hoverVideo: "https://cdn.prod.website-files.com/630534398d9471ade12fc55f%2F66a807824356254d61fb28a4_Dribbble%20One%20Post-transcode.mp4",
  },
  {
    name: "Q Industrial",
    img: "https://cdn.prod.website-files.com/6416fc1e04ae8a3c2ac1339e/665eef9b5f1781d07a76d973_Q%20Industrial%20Cover.avif",
    hoverVideo: "https://assets-global.website-files.com/630534398d9471ade12fc55f%2F6654e5f759c40ce3a992d23f_Home-Scroll-transcode.mp4",
  }
];

export default function FeaturedProjects() {
  return (
    <section className="w-full bg-black py-24 px-6 md:px-12 pointer-events-auto">
      <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-8 items-start relative max-w-[1800px] mx-auto">
        
        {/* Left Side: Images Grid */}
        <div className="w-full lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative w-full aspect-[4/5] bg-[#111] overflow-hidden cursor-pointer">
              <img 
                src={project.img} 
                alt={project.name} 
                className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              <video 
                src={project.hoverVideo}
                autoPlay 
                muted 
                loop 
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        {/* Right Side: Sticky Text */}
        <div className="w-full lg:w-[45%] lg:sticky lg:top-40 flex flex-col gap-16 lg:pl-16 pt-8">
          <div className="flex justify-between items-start">
            <h2 className="text-[3.5rem] md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter">
              <div><span className="font-pixel text-[0.9em] align-baseline tracking-normal pr-1">F</span>eatured</div>
              <div><span className="font-pixel text-[0.9em] align-baseline tracking-normal pr-1">P</span>rojects</div>
            </h2>
            <span className="text-5xl md:text-6xl lg:text-[5rem] font-normal leading-[0.9]">10</span>
          </div>
          
          <a href="/work" className="flex justify-between items-center border border-white/20 py-4 px-6 hover:bg-white/10 transition-colors group">
            <span className="text-sm tracking-wide font-medium">View All</span>
            <span className="text-sm font-semibold group-hover:translate-x-1 transition-transform">47</span>
          </a>
        </div>
        
      </div>
    </section>
  );
}
