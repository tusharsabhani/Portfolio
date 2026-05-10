import SectionHeader from './SectionHeader';

export default function TechStackSection() {
  return (
    <section id="tech" className="relative py-8 overflow-hidden flex items-center scroll-mt-32">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] pointer-events-none opacity-40 z-0">
        <div className="absolute inset-0 rounded-full overflow-hidden shadow-[inset_0_0_100px_rgba(0,251,251,0.2)] flex items-center justify-center">

        </div>
        
        {/* Holographic Rings Decoration */}
        <div className="absolute inset-0 flex items-center justify-center -rotate-x-[75deg] perspective-[1000px] transform-style-[preserve-3d]">
           <div className="absolute w-[160%] h-[160%] border border-[#00fbfb]/20 border-dashed rounded-full animate-[spin_200s_linear_infinite]"></div>
           <div className="absolute w-[130%] h-[130%] border border-[#00fbfb]/30 rounded-full animate-[spin_150s_linear_infinite_reverse]"></div>
           <div className="absolute w-[105%] h-[105%] border border-cyan-400/40 border-dashed rounded-full animate-[spin_100s_linear_infinite]"></div>
           <div className="absolute w-[85%] h-[85%] border border-[#00fbfb]/50 rounded-full animate-[spin_80s_linear_infinite_reverse]"></div>
        </div>
      </div>

      <div className="container mx-auto px-8 lg:px-24 relative z-20 max-w-[1440px]">
        <SectionHeader
          kicker="SYSTEM INVENTORY // CORE_MODULES"
          title="TECHNICAL ARCHITECTURE"
          description="Mapping the coordinates of my digital expertise. Each module represents a core domain, housing the gravitational anchors of my engineering journey."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full">
          {/* Programming Languages */}
          <div className="glass-panel p-6 rounded-xl border-l-4 border-[#00fbfb] relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <span className="material-symbols-outlined text-5xl text-[#00fbfb]">code_blocks</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mb-2 uppercase tracking-wider">01_Languages</h3>
            <p className="font-sans text-xs text-slate-400 mb-4">High-concurrency systems design using robust compiled and interpreted languages.</p>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Java', 'C++', 'SQL'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-[#00fbfb]/10 border border-[#00fbfb]/30 rounded-full text-[9px] font-display font-bold tracking-widest text-[#00fbfb] uppercase shadow-[0_0_10px_rgba(0,251,251,0.1)]">{skill}</span>
              ))}
            </div>
          </div>

          {/* AI/ML */}
          <div className="glass-panel p-6 rounded-xl border-l-4 border-[#622599] relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <span className="material-symbols-outlined text-5xl text-[#ddb7ff]">neurology</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mb-2 uppercase tracking-wider">02_Intelligence</h3>
            <p className="font-sans text-xs text-slate-400 mb-4">Neural network optimization, fine-tuning, and scalable inference for complex models.</p>
            <div className="flex flex-wrap gap-2">
              {['LLMs (GPT/Claude)', 'RAG Systems', 'Vector Databases', 'Whisper AI'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-[#622599]/30 border border-[#ddb7ff]/30 rounded-full text-[9px] font-display font-bold tracking-widest text-[#ddb7ff] uppercase shadow-[0_0_10px_rgba(221,183,255,0.1)]">{skill}</span>
              ))}
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div className="glass-panel p-6 rounded-xl border-l-4 border-emerald-500 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <span className="material-symbols-outlined text-5xl text-emerald-400">deployed_code</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mb-2 uppercase tracking-wider">03_Frameworks</h3>
            <p className="font-sans text-xs text-slate-400 mb-4">Building robust backend architectures and sleek frontend interfaces for comprehensive UX.</p>
            <div className="flex flex-wrap gap-2">
              {['FastAPI', 'Spring Boot', 'Angular', 'Streamlit', 'LangChain'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-[9px] font-display font-bold tracking-widest text-emerald-400 uppercase shadow-[0_0_10px_rgba(52,211,153,0.1)]">{skill}</span>
              ))}
            </div>
          </div>
          
          {/* Cloud & Infra */}
          <div className="glass-panel p-6 rounded-xl border-l-4 border-orange-500 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <span className="material-symbols-outlined text-5xl text-orange-400">cloud</span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mb-2 uppercase tracking-wider">04_Cloud_Infra</h3>
            <p className="font-sans text-xs text-slate-400 mb-4">Deploying and scaling systems across enterprise cloud environments with high reliability.</p>
            <div className="flex flex-wrap gap-2">
              {['Azure', 'AWS', 'MinIO', 'Docker/K8s'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-orange-500/10 border border-orange-500/30 rounded-full text-[9px] font-display font-bold tracking-widest text-orange-400 uppercase shadow-[0_0_10px_rgba(251,146,60,0.1)]">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
