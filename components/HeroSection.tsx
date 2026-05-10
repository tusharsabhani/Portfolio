export default function HeroSection() {
  return (
    <section id="home" className="relative w-full flex items-center justify-center lg:items-start lg:justify-start pt-24 lg:pt-32 h-[100svh] overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background"></div>
      </div>


      {/* HUD Interface Elements */}
      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-12 opacity-30 hidden md:flex">
        <div className="flex justify-between items-start">
          <div className="w-32 h-32 border-l border-t border-cyan-500/40 relative">
            <div className="absolute top-2 left-2 font-display font-bold text-[10px] tracking-widest text-cyan-400">POS: 42.083.11 / AX-9</div>
          </div>
          <div className="w-32 h-32 border-r border-t border-cyan-500/40 relative flex justify-end">
            <div className="absolute top-2 right-2 font-display font-bold text-[10px] tracking-widest text-cyan-400">SCAN: ACTIVE</div>
          </div>
        </div>
        <div className="flex justify-between items-end">
          <div className="w-32 h-32 border-l border-b border-cyan-500/40 relative flex items-end">
            <div className="absolute bottom-2 left-2 font-display font-bold text-[10px] tracking-widest text-cyan-400">FUEL: 89% // L-ION</div>
          </div>
          <div className="w-32 h-32 border-r border-b border-cyan-500/40 relative flex justify-end items-end">
            <div className="absolute bottom-2 right-2 font-display font-bold text-[10px] tracking-widest text-cyan-400">UPLINK: ENCRYPTED</div>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-30 max-w-[1440px] w-full px-8 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mx-auto mt-16 lg:mt-0">
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          @keyframes float-delayed-1 {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          @keyframes float-delayed-2 {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-25px); }
          }
        `}} />
        
        <div className="glass-panel p-6 md:p-8 rounded-xl relative overflow-hidden group w-full lg:w-1/2 max-w-[560px]">
          <div className="scanline"></div>
          
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(0,251,251,1)]"></div>
            <span className="font-display font-bold text-cyan-400 tracking-[0.2em] text-[10px] uppercase">MISSION CONTROL: ONLINE</span>
          </div>
          
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight mb-2 tracking-tight flex items-baseline flex-wrap gap-x-2">
            Tushar Sabhani <span className="text-cyan-400">—</span>
            <span className="text-slate-300 text-sm md:text-base font-normal">Senior Software Engineer</span>
          </h1>
          
          <h2 className="font-display text-[10px] md:text-xs font-bold text-cyan-300/80 tracking-[0.2em] uppercase">
            Backend & AI Specialist
          </h2>
          
          <p className="font-sans text-xs md:text-sm text-slate-400 max-w-full mb-8 mt-6 border-l-2 border-cyan-500/30 pl-4 leading-relaxed">
            I build things with AI and code. Off the screen, I live for match days, lose myself in good shows, and hunt for the next great meal.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-black/60 group-hover:border-cyan-400 transition-all duration-500 relative">
                <span className="material-symbols-outlined text-cyan-400 text-lg z-10">terminal</span>
                <div className="absolute inset-0 rounded-full border-t border-cyan-400 animate-[spin_8s_linear_infinite]"></div>
              </div>
              <span className="font-display font-bold text-[8px] tracking-widest uppercase text-slate-400 group-hover:text-cyan-400 transition-colors">BACKEND_CORE</span>
            </div>

            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-black/60 group-hover:border-cyan-400 transition-all duration-500 relative">
                <span className="material-symbols-outlined text-cyan-400 text-lg z-10">smart_toy</span>
                <div className="absolute inset-0 rounded-full border-r border-cyan-400 animate-[spin_10s_linear_infinite_reverse]"></div>
              </div>
              <span className="font-display font-bold text-[8px] tracking-widest uppercase text-slate-400 group-hover:text-cyan-400 transition-colors">AI_AGENTS</span>
            </div>

            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-black/60 group-hover:border-cyan-400 transition-all duration-500 relative">
                <span className="material-symbols-outlined text-cyan-400 text-lg z-10">hub</span>
                <div className="absolute inset-0 rounded-full border-b border-cyan-400 animate-[spin_12s_linear_infinite]"></div>
              </div>
              <span className="font-display font-bold text-[8px] tracking-widest uppercase text-slate-400 group-hover:text-cyan-400 transition-colors">MICROSERVICES</span>
            </div>

            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-black/60 group-hover:border-cyan-400 transition-all duration-500 relative">
                <span className="material-symbols-outlined text-cyan-400 text-lg z-10">neurology</span>
                <div className="absolute inset-0 rounded-full border-l border-cyan-400 animate-[spin_14s_linear_infinite_reverse]"></div>
              </div>
              <span className="font-display font-bold text-[8px] tracking-widest uppercase text-slate-400 group-hover:text-cyan-400 transition-colors">LLMS</span>
            </div>

            <div className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-black/60 group-hover:border-cyan-400 transition-all duration-500 relative">
                <span className="material-symbols-outlined text-cyan-400 text-lg z-10">database</span>
                <div className="absolute inset-0 rounded-full border-t border-cyan-400 animate-[spin_6s_linear_infinite]"></div>
              </div>
              <span className="font-display font-bold text-[8px] tracking-widest uppercase text-slate-400 group-hover:text-cyan-400 transition-colors">ARCH_SCALING</span>
            </div>
          </div>
          


          {/* Floating Data Points HUD Effect */}
          <div className="absolute -right-4 top-1/4 flex flex-col gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 hidden md:flex">
            <div className="bg-black/60 border border-cyan-500/30 p-2 rounded backdrop-blur-md">
              <div className="text-[8px] font-display font-bold tracking-widest uppercase text-cyan-500">PING</div>
              <div className="text-xs font-display font-medium text-white">0.02ms</div>
            </div>
            <div className="bg-black/60 border border-cyan-500/30 p-2 rounded backdrop-blur-md">
              <div className="text-[8px] font-display font-bold tracking-widest uppercase text-cyan-500">LOAD</div>
              <div className="text-xs font-display font-medium text-white">LOW</div>
            </div>
          </div>
        </div>

        {/* Astronaut Avatar */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end mt-12 lg:mt-0 relative z-40">
          <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] animate-[float_6s_ease-in-out_infinite]">
            {/* Spinning HUD rings */}
            <div className="absolute inset-[-15%] md:inset-[-10%] rounded-full border border-dashed border-[#00fbfb]/30 animate-[spin_40s_linear_infinite] pointer-events-none"></div>
            <div className="absolute inset-[-8%] md:inset-[-5%] rounded-full border border-[#00fbfb]/20 animate-[spin_30s_linear_infinite_reverse] pointer-events-none"></div>
            
            {/* The Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#00fbfb]/50 shadow-[0_0_30px_rgba(0,251,251,0.2)] bg-black z-10">
               <img src="/images/Tushar_Astronaut.jpeg" alt="Tushar Sabhani - Astronaut" className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
            </div>

            {/* Floating Data Points for Avatar */}
            <div className="absolute top-10 -right-2 md:-right-8 bg-black/80 border border-[#00fbfb]/40 p-2 rounded backdrop-blur-md animate-[float-delayed-1_5s_ease-in-out_infinite] z-20">
              <div className="text-[8px] font-display font-bold tracking-widest uppercase text-cyan-400">BIOMETRICS</div>
              <div className="text-xs font-display font-medium text-white text-right">STABLE</div>
            </div>
            
            <div className="absolute bottom-20 -left-2 md:-left-6 bg-black/80 border border-[#00fbfb]/40 p-2 rounded backdrop-blur-md animate-[float-delayed-2_7s_ease-in-out_infinite] z-20">
              <div className="text-[8px] font-display font-bold tracking-widest uppercase text-cyan-400">SUIT_TEMP</div>
              <div className="text-xs font-display font-medium text-white">NOMINAL</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
