import SectionHeader from './SectionHeader';

export default function UplinkSection() {
  return (
    <section id="uplink" className="relative z-10 pt-4 pb-8 px-8 lg:px-24 max-w-[1440px] mx-auto flex flex-col bg-gradient-to-b from-transparent to-black scroll-mt-32">
      <SectionHeader
        kicker="COMM_LINK // SECURE_CHANNEL"
        title="INITIATE UPLINK"
        description="Open for encrypted transmissions regarding deep-space engineering roles, scalable backend architecture discussions, and AI frontier operations."
      />

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16 relative mx-auto">
        <div className="flex flex-col items-start pt-4">
          <div className="flex flex-col gap-4 w-full">
             <div className="flex items-center gap-4 p-4 glass-panel border-l-2 border-[#00fbfb] hover:bg-[#00fbfb]/5 transition-colors group w-full">
                <span className="material-symbols-outlined text-[#00fbfb] text-xl group-hover:scale-110 transition-transform shrink-0">mail</span>
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 overflow-hidden flex-1">
                   <p className="font-display font-bold text-[10px] text-slate-500 tracking-widest uppercase shrink-0">TRANSMISSION_TO</p>
                   <p className="text-slate-600 text-[10px] shrink-0 hidden md:block">-</p>
                   <p className="font-sans text-sm text-slate-200 truncate select-all selection:bg-[#00fbfb]/30">tsabhani08@gmail.com</p>
                </div>
             </div>

             <a href="https://www.linkedin.com/in/tushar-sabhani/" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 glass-panel border-l-2 border-[#0A66C2] hover:bg-[#0A66C2]/10 transition-colors group w-full">
                <span className="material-symbols-outlined text-[#0A66C2] text-xl group-hover:scale-110 transition-transform shrink-0">language</span>
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 overflow-hidden">
                   <p className="font-display font-bold text-[10px] text-slate-500 tracking-widest uppercase shrink-0">PROFESSIONAL_NETWORK</p>
                   <p className="text-slate-600 text-[10px] shrink-0 hidden md:block">-</p>
                   <p className="font-sans text-sm text-slate-200 truncate">linkedin.com/in/tushar-sabhani</p>
                </div>
             </a>

             <a href="https://github.com/tusharsabhani" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 glass-panel border-l-2 border-white/50 hover:bg-white/10 transition-colors group w-full">
                <span className="material-symbols-outlined text-white text-xl group-hover:scale-110 transition-transform shrink-0">code</span>
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 overflow-hidden">
                   <p className="font-display font-bold text-[10px] text-slate-500 tracking-widest uppercase shrink-0">CODE_REPOSITORY</p>
                   <p className="text-slate-600 text-[10px] shrink-0 hidden md:block">-</p>
                   <p className="font-sans text-sm text-slate-200 truncate">github.com/tusharsabhani</p>
                </div>
             </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center group h-[400px] -mt-16 md:-mt-24">
           <div className="absolute inset-0 rounded-full border border-dashed border-[#00fbfb]/30 animate-[spin_60s_linear_infinite]"></div>
           <div className="absolute inset-10 rounded-full border border-[#00fbfb]/20 animate-[spin_40s_linear_infinite_reverse]"></div>
           <div className="absolute inset-20 rounded-full border-t border-b border-cyan-400/50 animate-[spin_20s_linear_infinite]"></div>
           
           
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
           
           <div className="relative z-10 glass-panel px-4 py-3 flex flex-col items-center border border-[#00fbfb]/30 rounded-lg shadow-[0_0_15px_rgba(0,251,251,0.1)]">
              <span className="font-display font-bold text-[#00fbfb] text-[8px] tracking-[0.2em] uppercase mb-2">SIGNAL_STRENGTH</span>
              <div className="flex gap-[3px] items-end h-4">
                 <div className="w-[3px] h-1.5 bg-[#00fbfb] animate-pulse rounded-sm"></div>
                 <div className="w-[3px] h-2 bg-[#00fbfb] animate-pulse delay-75 rounded-sm"></div>
                 <div className="w-[3px] h-3 bg-[#00fbfb] animate-pulse delay-150 rounded-sm"></div>
                 <div className="w-[3px] h-4 bg-[#00fbfb] animate-pulse delay-300 rounded-sm"></div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
