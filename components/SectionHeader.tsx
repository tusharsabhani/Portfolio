import React from 'react';

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export default function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-6 w-full flex flex-col items-start text-left relative z-20">
      <div className="inline-flex items-center gap-2 mb-4">
        <span className="w-2 h-2 bg-[#00fbfb] rounded-full animate-pulse shadow-[0_0_8px_#00fbfb]"></span>
        <span className="font-display font-bold text-[#00fbfb] text-[10px] tracking-[0.3em] uppercase">
          {kicker}
        </span>
      </div>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-tight">
        {title}
      </h2>
      <p className="font-sans text-xs md:text-sm text-slate-400 w-full xl:whitespace-nowrap leading-relaxed border-l-2 border-[#00fbfb]/30 pl-4">
        {description}
      </p>
    </header>
  );
}
