"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "motion/react";
import SectionHeader from './SectionHeader';

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const mX = useMotionValue(0);
  const mY = useMotionValue(0);
  const smoothX = useSpring(mX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mX.set(e.clientX / window.innerWidth - 0.5);
      mY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mX, mY]);

  // Main 1: AI Assistant
  const x0Off = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const y0Off = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);
  const cx0 = useMotionTemplate`calc(20% + ${x0Off}px)`;
  const cy0 = useMotionTemplate`calc(20% + ${y0Off}px)`;

  // Main 2: Data Pipeline
  const x1Off = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const y1Off = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const cx1 = useMotionTemplate`calc(80% + ${x1Off}px)`;
  const cy1 = useMotionTemplate`calc(35% + ${y1Off}px)`;

  // Main 3: NN Optimizer
  const x2Off = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const y2Off = useTransform(smoothY, [-0.5, 0.5], [20, -20]);
  const cx2 = useMotionTemplate`calc(50% + ${x2Off}px)`;
  const cy2 = useMotionTemplate`calc(75% + ${y2Off}px)`;

  // Tiny D1
  const x3Off = useTransform(smoothX, [-0.5, 0.5], [-25, 25]);
  const y3Off = useTransform(smoothY, [-0.5, 0.5], [0, 0]);
  const cx3 = useMotionTemplate`calc(40% + ${x3Off}px)`;
  const cy3 = useMotionTemplate`calc(40% + ${y3Off}px)`;

  // Tiny D2
  const x4Off = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const y4Off = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  const cx4 = useMotionTemplate`calc(70% + ${x4Off}px)`;
  const cy4 = useMotionTemplate`calc(75% + ${y4Off}px)`;

  // Tiny D3
  const x5Off = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const y5Off = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);
  const cx5 = useMotionTemplate`calc(15% + ${x5Off}px)`;
  const cy5 = useMotionTemplate`calc(60% + ${y5Off}px)`;

  // Tiny D4
  const x6Off = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const y6Off = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const cx6 = useMotionTemplate`calc(60% + ${x6Off}px)`;
  const cy6 = useMotionTemplate`calc(5% + ${y6Off}px)`;

  // Open Endpoints (Fading into the void)
  const cx7 = useMotionTemplate`calc(-5% + ${x0Off}px)`;
  const cy7 = useMotionTemplate`calc(10% + ${y0Off}px)`;

  const cx8 = useMotionTemplate`calc(-5% + ${x5Off}px)`;
  const cy8 = useMotionTemplate`calc(80% + ${y5Off}px)`;

  const cx9 = useMotionTemplate`calc(105% + ${x6Off}px)`;
  const cy9 = useMotionTemplate`calc(10% + ${y6Off}px)`;

  const cx10 = useMotionTemplate`calc(105% + ${x4Off}px)`;
  const cy10 = useMotionTemplate`calc(85% + ${y4Off}px)`;

  const allPoints = [
    { cx: cx0, cy: cy0 },
    { cx: cx1, cy: cy1 },
    { cx: cx2, cy: cy2 },
    { cx: cx3, cy: cy3 },
    { cx: cx4, cy: cy4 },
    { cx: cx5, cy: cy5 },
    { cx: cx6, cy: cy6 },
    // Open Endpoints (7 to 10)
    { cx: cx7, cy: cy7 },
    { cx: cx8, cy: cy8 },
    { cx: cx9, cy: cy9 },
    { cx: cx10, cy: cy10 }
  ];

  const connections = [
    [0, 6], [0, 3], [0, 5],
    [1, 6], [1, 3], [1, 4],
    [2, 3], [2, 4], [2, 5],
    [3, 4], [3, 5], [3, 6], [4, 6], [5, 6],
    // Open End connections
    [0, 7], // Card 0 to top-left void
    [5, 8], // Dot 5 to bottom-left void
    [6, 9], // Dot 6 to top-right void
    [4, 10] // Dot 4 to bottom-right void
  ];

  const cards = [
    {
      id: "01",
      icon: "radar",
      title: "CHAINWATCH INTEL",
      desc: "Local-first retail risk intelligence engine. Monitors supply chain disruptions, inventory pressure, and fulfillment telemetry using FastAPI, Next.js, and autonomous AI agents.",
      btn: "ACCESS_REPO",
      link: "https://github.com/tusharsabhani/ChainWatch"
    },
    {
      id: "02",
      icon: "search_insights",
      title: "COMPANY INSIGHTS AI",
      desc: "Autonomous intelligence extractor. Utilizes real-time crawling and LLM summarization to synthesize financials, news, and organizational metrics from deep web sources.",
      btn: "ACCESS_REPO",
      link: "https://github.com/tusharsabhani/Company-Insights-AI"
    },
    {
      id: "03",
      icon: "public",
      title: "DECENTRALIZED INTERNET",
      desc: "Built and tested a decentralized internet system extending BitTorrent's peer-to-peer protocol. Compared response time, cost, and reliability against traditional centralized infrastructure. Demonstrated use case as ad-hoc internet for remote areas without external connectivity.",
      btn: "READ_PAPER",
      link: "https://drive.google.com/file/d/1RlYFnvTMXQt41RZIV-8sCfJUJCvSqQ9I/view"
    },
    {
      id: "04",
      icon: "lock",
      title: "CLASSIFIED_MODULE",
      desc: "System data restricted. Further authorization required to decrypt this module's operational parameters and source architecture.",
      btn: "ENCRYPTED",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="relative z-10 w-full max-w-[1440px] px-8 lg:px-24 mx-auto flex flex-col items-center pt-16 pb-4 scroll-mt-32">
      <style dangerouslySetInnerHTML={{ __html: `
        .scanline {
            background: linear-gradient(to right, transparent, rgba(0, 251, 251, 0.4), transparent);
            width: 100%;
            height: 1px;
            position: absolute;
            top: 0;
            animation: scan 8s linear infinite;
        }
        @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(1000%); }
        }
      `}} />

      <SectionHeader
        kicker="SYSTEM LOGS // DEPLOYED_MODULES"
        title="DEPLOYED MODULES"
        description="Live telemetry from operational systems. Architectural readouts of deployed autonomous tools, pipelines, and algorithmic frameworks."
      />

      {/* Desktop Neural Net Layout */}
      <div className="hidden lg:block relative w-full h-[500px] mt-4 max-w-6xl mx-auto">
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="neonLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(0, 251, 251, 0.1)" />
              <stop offset="50%" stopColor="rgba(0, 251, 251, 0.6)" />
              <stop offset="100%" stopColor="rgba(0, 251, 251, 0.1)" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {connections.map(([start, end], i) => (
            <motion.line
              key={i}
              x1={allPoints[start].cx}
              y1={allPoints[start].cy}
              x2={allPoints[end].cx}
              y2={allPoints[end].cy}
              stroke="url(#neonLine)"
              strokeWidth={1.5}
              strokeDasharray="4 6"
              className="opacity-70"
            />
          ))}

          {[2, 3, 6].map((idx) => (
            <motion.circle
              key={`dot-${idx}`}
              cx={allPoints[idx].cx}
              cy={allPoints[idx].cy}
              r={4}
              fill="#00fbfb"
              filter="url(#glow)"
              className="opacity-80"
            />
          ))}
        </svg>

        {/* Nodes mapped manually for desktop coordinates */}
        {[0, 1, 2, 3].map((cardIdx) => {
          const pointMap = [0, 1, 4, 5];
          const pointIdx = pointMap[cardIdx];
          
          let alignClass = "";
          let dotClass = "";
          if (cardIdx === 0) {
            alignClass = "translate-x-0 translate-y-0"; // top-left
            dotClass = "-top-1.5 -left-1.5";
          } else if (cardIdx === 1) {
            alignClass = "-translate-x-full translate-y-0"; // top-right
            dotClass = "-top-1.5 -right-1.5";
          } else if (cardIdx === 2) {
            alignClass = "-translate-x-full translate-y-0"; // point 4 (bottom-right)
            dotClass = "-top-1.5 -right-1.5";
          } else {
            alignClass = "translate-x-0 translate-y-0"; // point 5 (bottom-left)
            dotClass = "-top-1.5 -left-1.5";
          }

          return (
            <motion.div key={cardIdx} style={{ left: allPoints[pointIdx].cx, top: allPoints[pointIdx].cy }} className={`absolute ${expandedId === cards[cardIdx].id ? 'z-50' : 'z-20'}`}>
              <div className={`w-[280px] lg:w-[320px] ${alignClass}`}>
                <CardContent 
                  {...cards[cardIdx]} 
                  dotClass={dotClass}
                  isExpanded={expandedId === cards[cardIdx].id}
                  onToggle={() => setExpandedId(expandedId === cards[cardIdx].id ? null : cards[cardIdx].id)}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Stacked Layout */}
      <div className="flex flex-col gap-4 w-full lg:hidden mt-2 relative z-20">
        {cards.map((card, idx) => (
          <div key={idx} className="w-full">
            <CardContent 
              {...card} 
              isExpanded={expandedId === card.id}
              onToggle={() => setExpandedId(expandedId === card.id ? null : card.id)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function CardContent({ id, icon, title, desc, btn, link, dotClass, isExpanded, onToggle }: { id: string, icon: string, title: string, desc: string, btn: string, link?: string, dotClass?: string, isExpanded?: boolean, onToggle?: () => void }) {
  return (
    <div 
      onClick={onToggle}
      className={`relative p-5 w-full rounded-xl bg-black/80 backdrop-blur-xl border shadow-[0_0_30px_rgba(0,251,251,0.15)] transition-all duration-500 cursor-pointer overflow-hidden group ${isExpanded ? 'border-cyan-400 shadow-[0_0_50px_rgba(0,251,251,0.3)]' : 'border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-[0_0_40px_rgba(0,251,251,0.2)] hover:-translate-y-1'}`}
    >
      {/* Node center indicator dot */}
      <div className={`absolute w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_12px_rgba(0,251,251,1)] z-10 before:absolute before:inset-0 before:bg-cyan-400 before:rounded-full before:animate-ping ${dotClass || '-top-1.5 -left-1.5'}`}></div>
      
      <div className="flex flex-col">
        {/* Header - Always visible */}
        <div className="flex justify-between items-center gap-4 w-full">
          <h3 className={`font-display text-sm md:text-base font-bold uppercase tracking-wider leading-tight transition-colors ${isExpanded ? 'text-[#00fbfb]' : 'text-white group-hover:text-[#00fbfb]'}`}>{title}</h3>
          <span className={`material-symbols-outlined text-cyan-400 drop-shadow-[0_0_8px_rgba(0,251,251,0.8)] shrink-0 transition-transform ${isExpanded ? 'scale-110 text-2xl' : 'text-xl'}`}>{icon}</span>
        </div>
        
        {/* Expanded Content */}
        <div className={`grid transition-all duration-500 ease-in-out w-full ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
           <div className="overflow-hidden flex flex-col gap-4">
             <p className="text-slate-400 font-sans text-xs leading-relaxed border-l-2 border-cyan-500/30 pl-4">{desc}</p>
             
             <a href={link || "#"} target={link && link !== '#' ? "_blank" : "_self"} rel="noreferrer" onClick={(e) => { e.stopPropagation(); if(!link || link === '#') e.preventDefault(); }} className="flex items-center justify-center gap-2 py-3 rounded border border-cyan-500/50 text-cyan-400 font-display font-bold text-[10px] hover:bg-cyan-400 hover:text-black transition-all hover:shadow-[0_0_20px_rgba(0,251,251,0.5)] uppercase tracking-widest w-full pointer-events-auto cursor-pointer mt-1">
               <span className="material-symbols-outlined text-sm">{icon}</span>
               {btn}
             </a>
           </div>
        </div>
      </div>
    </div>
  );
}
