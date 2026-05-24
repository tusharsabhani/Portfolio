"use client";
import { useState, useRef } from 'react';
import SectionHeader from './SectionHeader';

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Velocius AI Labs",
    period: "Sep 2023 - Present",
    hasMultipleRoles: true,
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Nov 2025 - Present",
        achievements: [
          "Built a financial reconciliation platform for medical practices consolidating data from various payment sources, reducing daily reconciliation from 2 hours to ~2 minutes. Extended with an agentic NL-to-SQL assistant using Azure OpenAI and pgvector, enabling non-technical users to query financial data in plain English.",
          "Built a domain-agnostic agentic platform that interviews clients via a configurable conversational flow and synthesizes responses into a structured knowledge base, powering downstream agents for competitive intelligence, industry landscape analysis, stakeholder analysis, and strategic recommendations.",
          "Migrated document processing pipeline from Azure to on-premises infrastructure using MinIO, MinerU and SuryaOCR."
        ]
      },
      {
        title: "Software Engineer",
        period: "Sep 2023 - Oct 2025",
        achievements: [
          "Built data extraction pipeline using LLMs, OCR, and FastAPI to process finance documents, cutting processing from 4 weeks to 1-2 hours. Also built a RAG chatbot using Pinecone that answers queries from internal docs, reducing support tickets by 40%.",
          "Built post-call analysis system using Whisper for transcription and LLMs for sentiment analysis. During rollout, satisfaction increased by 78% and revenue grew by 45%."
        ]
      }
    ],
    tech: ["MINIO", "FASTAPI", "SURYA_OCR", "LLMS", "WHISPER", "RAG"]
  },
  {
    role: "Software Engineer",
    company: "Codemantra",
    period: "Jul 2022 - Sep 2023",
    achievements: [
      "Built modules to validate PDFs, EPUBs, DOCX, and XLSX files for WCAG and PDF/UA accessibility compliance.",
      "Streamlined PDF validation and tagging to enhance screen reader readability."
    ],
    tech: ["PDF_PARSING", "WCAG", "ACCESSIBILITY"]
  },
  {
    role: "Software Engineer Trainee",
    company: "Cognizant",
    period: "Apr 2021 - Jul 2022",
    hasMultipleRoles: true,
    roles: [
      {
        title: "Software Engineer Trainee",
        period: "Aug 2021 - Jul 2022",
        achievements: [
          "Built microservices with Spring Boot and MySQL for subscription management and payment processing.",
          "Wrote comprehensive unit tests (JUnit, Mockito) achieving 85% code coverage.",
          "Built customer portal with Angular for subscription dashboards and invoice history."
        ]
      },
      {
        title: "Intern",
        period: "Apr 2021 - Aug 2021",
        achievements: [
          "Created a Java Spring Boot application enabling insurance agents to seamlessly manage policy details and generate new quotes.",
          "Developed the frontend user interface utilizing JSP for dynamic content delivery.",
          "Deployed scalable microservices infrastructure utilizing AWS Elastic Beanstalk."
        ]
      }
    ],
    tech: ["SPRING_BOOT", "MYSQL", "ANGULAR", "JSP", "AWS"]
  },
  {
    role: "Quality Assurance Intern",
    company: "Paytm",
    period: "Jun 2019 - Jul 2019",
    achievements: [
      "Performed manual, functional, and integration testing for Paytm Insurance utilizing Postman.",
      "Developed API automation scripts using Java and TestNG, significantly enhancing testing efficiency and test coverage."
    ],
    tech: ["JAVA", "POSTMAN", "TESTNG", "API_TESTING", "QA"]
  }
];

export default function ArchivesSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const card = scrollRef.current.children[0] as HTMLElement;
      const gap = 24; // gap-6 is 24px
      const scrollAmount = card ? card.offsetWidth + gap : 350;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="archives" className="relative z-10 py-8 max-w-[1440px] px-8 lg:px-24 mx-auto scroll-mt-32">
      

      <SectionHeader
        kicker="MISSION LOGS // EMPLOYMENT_HISTORY"
        title="SURFACE EXPLORATION"
        description="Deploying deep-space architectural solutions across high-gravity enterprise environments. Scroll through the timeline to decode mission details."
      />

      <div className="relative w-full z-40 group flex items-start">
        
        {/* Horizontal Timeline Line */}
        <div className="absolute top-[84px] left-0 w-full h-[1px] bg-[#00fbfb]/10 -translate-y-1/2 pointer-events-none"></div>

        {/* Scroll Left Button */}
        <button 
          onClick={() => scroll('left')} 
          className="hidden md:flex shrink-0 w-12 h-12 items-center justify-center bg-black/50 backdrop-blur-md border border-transparent hover:border-[#00fbfb]/30 text-slate-500 hover:text-[#00fbfb] rounded-full transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] opacity-40 hover:opacity-100 pointer-events-auto cursor-pointer mr-4 lg:mr-8 z-50 mt-[172px]"
        >
          <span className="material-symbols-outlined text-3xl">chevron_left</span>
        </button>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto pb-8 pt-4 gap-6 snap-x snap-mandatory scrollbar-hide relative items-start w-full h-auto min-h-[400px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] z-40 pointer-events-auto"
        >
        {experiences.map((exp, idx) => {
          const isExpanded = expandedIdx === idx;
          
          return (
            <div 
              key={idx} 
              className="w-[85vw] md:w-[320px] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start relative flex flex-col justify-start z-40 pointer-events-auto"
              onClick={() => setExpandedIdx(isExpanded ? null : idx)}
            >
              <div className={`cursor-pointer glass-panel p-6 relative overflow-hidden group transition-all duration-500 flex flex-col items-center text-center bg-black/60 border ${isExpanded ? 'border-[#00fbfb] shadow-[0_0_30px_rgba(0,251,251,0.15)] bg-black/80 -translate-y-2' : 'border-[#00fbfb]/20 hover:border-[#00fbfb]/40 hover:-translate-y-2'} min-h-[360px]`}>
                <div className={`absolute top-0 left-0 w-2 h-2 ${isExpanded ? 'bg-cyan-300 shadow-[0_0_15px_#00fbfb]' : 'bg-[#00fbfb] shadow-[0_0_8px_#00fbfb]'} transition-colors`}></div>
                
                <div className="flex flex-col items-center justify-center mb-2 gap-4 w-full">
                  <div className="relative flex items-center justify-center w-20 h-20 mb-6 mt-2">
                    {/* Outer boundary: Rotating dashed squircle like the image but moving like the code */}
                    <div className={`absolute inset-0 rounded-[1.1rem] border border-dashed border-cyan-400/30 rotate-45 ${idx % 2 === 0 ? 'animate-[spin_10s_linear_infinite]' : 'animate-[spin_15s_linear_infinite_reverse]'}`}></div>
                    {/* Inner bounday: Upright squircle */}
                    <div className="absolute inset-0 rounded-[1.1rem] border border-cyan-500/40 bg-black/40 flex items-center justify-center">
                      <span className={`material-symbols-outlined text-4xl text-cyan-400 transition-transform duration-500 group-hover:scale-110 ${isExpanded ? 'scale-110' : ''}`}>
                        {idx === 0 ? 'deployed_code' : idx === 1 ? 'neurology' : idx === 2 ? 'code_blocks' : idx === 3 ? 'bug_report' : 'cloud'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-2 text-center flex flex-col items-center">
                    {exp.hasMultipleRoles && (
                      <span className="px-2 py-0.5 mb-2 bg-[#00fbfb]/10 border border-[#00fbfb]/30 text-[#00fbfb] font-display font-bold text-[7px] tracking-widest uppercase rounded">Multiple Roles</span>
                    )}
                    <h3 className={`font-display text-lg font-medium transition-colors ${isExpanded ? 'text-[#00fbfb]' : 'text-white group-hover:text-[#00fbfb]'}`}>{exp.role}</h3>
                    <p className={`font-display font-bold text-[9px] tracking-[0.2em] uppercase mt-2 transition-colors ${isExpanded ? 'text-cyan-300' : 'text-[#00fbfb]'}`}>{exp.company}</p>
                    <p className="font-display font-bold text-[8px] text-slate-500 tracking-[0.2em] uppercase mt-2">LOG_PERIOD: {exp.period}</p>
                  </div>
                </div>

                <div className={`grid transition-all duration-500 ease-in-out w-full text-left ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                  <div className="overflow-hidden flex flex-col gap-6">
                    {exp.roles ? (
                      <div className="flex flex-col gap-4">
                        {exp.roles.map((r, i) => (
                          <div key={i} className="flex flex-col gap-2">
                            <div className="flex justify-between items-center border-b border-[#00fbfb]/20 pb-1">
                              <span className="font-display font-bold text-[#00fbfb] text-[10px] uppercase tracking-wider">{r.title}</span>
                              <span className="font-mono text-slate-400 text-[8px]">{r.period}</span>
                            </div>
                            <ul className="space-y-3 text-slate-300 font-sans text-xs">
                              {r.achievements.map((item, j) => (
                                <li key={j} className="flex gap-3 leading-relaxed">
                                  <span className="text-[#00fbfb] text-[10px] mt-1.5 flex-shrink-0">▶</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="space-y-3 text-slate-300 font-sans text-xs flex-grow">
                        {exp.achievements?.map((item, i) => (
                          <li key={i} className="flex gap-3 leading-relaxed">
                            <span className="text-[#00fbfb] text-[10px] mt-1.5 flex-shrink-0">▶</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#00fbfb]/10 justify-center">
                      {exp.tech.map((t, i) => (
                         <span key={i} className="px-3 py-1 bg-[#00fbfb]/5 border border-[#00fbfb]/20 font-display font-bold text-[9px] tracking-widest uppercase text-slate-300 rounded-sm">
                            {t}
                         </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-center pt-4 border-t border-[#00fbfb]/10 w-full mt-4">
                   <span className="font-display font-medium text-[8px] tracking-[0.3em] uppercase text-[#00fbfb]/80 group-hover:text-[#00fbfb] transition-colors flex items-center gap-2">
                      <span className={`material-symbols-outlined text-[14px] ${isExpanded ? '' : 'animate-pulse'}`}>
                        {isExpanded ? 'close' : 'login'}
                      </span>
                      {isExpanded ? 'CLOSE SECURE LOG' : 'INITIATE FULL LOG DECODE'}
                   </span>
                </div>
              </div>
            </div>
          );
        })}
        </div>

        {/* Scroll Right Button */}
        <button 
          onClick={() => scroll('right')} 
          className="hidden md:flex shrink-0 w-12 h-12 items-center justify-center bg-black/50 backdrop-blur-md border border-transparent hover:border-[#00fbfb]/30 text-slate-500 hover:text-[#00fbfb] rounded-full transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] opacity-40 hover:opacity-100 pointer-events-auto cursor-pointer ml-4 lg:ml-8 z-50 mt-[172px]"
        >
          <span className="material-symbols-outlined text-3xl">chevron_right</span>
        </button>
      </div>


      

    </section>
  );
}
