export default function Navigation() {
  return (
    <>
      {/* Top scroll mask to cleanly fade out content */}
      <div className="fixed top-0 left-0 right-0 h-6 z-40 bg-black pointer-events-none"></div>
      <div className="fixed top-6 left-0 right-0 h-24 z-40 bg-gradient-to-b from-black to-transparent pointer-events-none"></div>

      <nav className="fixed top-0 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-8 py-3 w-[90%] max-w-[1440px] rounded-full mt-6 mx-auto bg-black/40 backdrop-blur-md border border-cyan-500/20 shadow-[0_0_15px_rgba(0,255,255,0.1)] font-display tracking-widest text-xs font-bold uppercase transition-all duration-300">
        <div className="text-lg font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">
          TUSHAR SABHANI // SSE
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#home" className="text-slate-400 hover:text-cyan-200 transition-colors duration-300">001_HOME</a>
          <a href="#archives" className="text-slate-400 hover:text-cyan-200 transition-colors duration-300">002_ARCHIVES</a>
          <a href="#tech" className="text-slate-400 hover:text-cyan-200 transition-colors duration-300">003_TECH_STACK</a>
          <a href="#projects" className="text-slate-400 hover:text-cyan-200 transition-colors duration-300">004_PROJECTS</a>
        </div>
        <a href="#uplink" className="bg-cyan-500/10 border border-cyan-500/30 px-6 py-2 rounded-full text-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_10px_rgba(0,255,255,0.3)] transition-all active:scale-95 duration-150 ease-in-out">
          INITIATE_CONTACT
        </a>
      </nav>
    </>
  );
}
