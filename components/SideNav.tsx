export default function SideNav() {
  return (
    <aside className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex flex-col w-20 hover:w-64 overflow-hidden group h-[819px] rounded-r-2xl border-r border-cyan-500/20 my-auto bg-black/60 backdrop-blur-2xl shadow-[10px_0_30px_rgba(0,0,0,0.8)] transition-all duration-500 ease-out">
      <div className="p-6 mb-8 flex items-center gap-4 border-b border-cyan-500/10">
        <div className="w-10 h-10 rounded-full border border-cyan-400 p-1 flex-shrink-0 bg-cyan-900/30 overflow-hidden relative">
          <img
            src="/images/observer.jpeg"
            alt="Astronaut HUD Interface"
            className="rounded-full w-full h-full object-cover"
          />
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          <div className="text-cyan-400 font-bold font-display uppercase tracking-widest text-sm text-[12px]">SECTOR-8</div>
          <div className="text-[10px] text-slate-500 tracking-tighter uppercase font-display">STATUS: ORBITAL</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 flex-grow px-3">
        {[
          { icon: 'explore', label: 'COORDINATES: ALPHA', href: '#home' },
          { icon: 'folder_open', label: 'COORDINATES: BETA', href: '#archives' },
          { icon: 'memory', label: 'COORDINATES: GAMMA', href: '#tech' },
          { icon: 'rocket_launch', label: 'COORDINATES: DELTA', href: '#projects' },
          { icon: 'terminal', label: 'COORDINATES: EPSILON', href: '#uplink' },
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            className="flex items-center gap-4 p-3 rounded-xl text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all outline-none focus:outline-none focus:text-cyan-400"
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="opacity-0 group-hover:opacity-100 whitespace-nowrap font-display tracking-widest text-[10px]">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
