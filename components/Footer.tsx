export default function Footer() {
  return (
    <footer className="w-full border-t border-[#00fbfb]/10 bg-black py-8 relative z-20">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-6 h-6 border border-[#00fbfb]/40 rounded-full relative overflow-hidden flex items-center justify-center bg-[#00fbfb]/10">
            <div className="w-2 h-2 bg-[#00fbfb] rounded-full animate-ping"></div>
          </div>
          <span className="font-display font-bold text-slate-500 text-[10px] tracking-widest uppercase">SYSTEM_ONLINE // DEPLOYMENT_SUCCESSFUL</span>
        </div>

        <div className="text-center font-display font-bold text-slate-600 text-[10px] tracking-widest uppercase">
          &copy; {new Date().getFullYear()} TUSHAR SABHANI. SECTOR-8 COMMAND OVERRIDE.
        </div>


      </div>
    </footer>
  );
}
