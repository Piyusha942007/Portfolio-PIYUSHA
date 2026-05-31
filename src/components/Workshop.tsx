import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Notebook, Globe, Rocket, Trophy, Users, Brain, Map,
  Sunset, Terminal, Sparkles, Star, ArrowRight,
  Database, Cpu, Network, Code, CheckCircle2,
  Flame, GraduationCap, RefreshCw
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────
   TYPES & BENTO DATA CONFIGURATIONS
   ────────────────────────────────────────────────────────── */

interface BentoItem {
  id: number;
  colSpan: string;
  year: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  glowColor: string;
  brief: string;
  details: string;
  skills: string[];
}

const bentoItems: BentoItem[] = [
  {
    id: 1,
    colSpan: 'col-span-12 md:col-span-4 h-[440px]',
    year: '2023',
    title: 'The First Notebook',
    subtitle: 'C, C++ & Logics',
    icon: Notebook,
    accentColor: '#D4AF37', // Gold
    glowColor: 'rgba(212, 175, 55, 0.15)',
    brief: 'The beginning of my programming journey. Learning C, C++, and Data Structures taught me to think logically and solve complex architecture problems.',
    details: 'Mastering low-level memory allocation, array manipulations, pointer calculations, and standard binary tree structures formed my solid foundation.',
    skills: ['C++', 'Data Structures', 'Logical Analysis']
  },
  {
    id: 2,
    colSpan: 'col-span-12 md:col-span-8 h-[440px]',
    year: '2024',
    title: 'The Browser Window',
    subtitle: 'Frontend Realities',
    icon: Globe,
    accentColor: '#8B5CF6', // Lavender
    glowColor: 'rgba(139, 92, 246, 0.15)',
    brief: 'The year I started building for the web. Moving from basic layouts to crafting immersive, responsive interactive client interfaces.',
    details: 'Sculpting client-side logic using modern ES6+ JavaScript, CSS flexboxes, grid systems, and transition APIs to build highly reactive web layouts.',
    skills: ['HTML & CSS', 'JavaScript', 'Responsive UI']
  },
  {
    id: 3,
    colSpan: 'col-span-12 md:col-span-7 h-[420px]',
    year: '2025',
    title: 'The Launch Pad',
    subtitle: 'Product Operations',
    icon: Rocket,
    accentColor: '#E5A8A6', // Rose Gold
    glowColor: 'rgba(229, 168, 166, 0.15)',
    brief: 'Moving beyond tutorials to create full-stack platforms, launching tools, and operating modular database architectures.',
    details: 'Deploying cloud hosting databases, managing active REST API routes, securing client auth, and engineering complete production-ready platforms.',
    skills: ['MERN Stack', 'RESTful APIs', 'Git Commits']
  },
  {
    id: 4,
    colSpan: 'col-span-12 md:col-span-5 h-[420px]',
    year: '2026',
    title: 'Hackathon Desk',
    subtitle: 'Achievements & Pressure',
    icon: Trophy,
    accentColor: '#D4AF37', // Gold
    glowColor: 'rgba(212, 175, 55, 0.15)',
    brief: 'Learning to build highly integrated, intelligent systems under intense timelines while collaborating with diverse engineers.',
    details: 'Achievements: Top 25 Teams in International Hackathon, Multiple AI and Full-Stack Hackathon Awards.',
    skills: ['Top 25 International', 'AI Hackathon Winner', 'Team Collabs']
  },
  {
    id: 5,
    colSpan: 'col-span-12 md:col-span-5 h-[420px]',
    year: '2026',
    title: 'Community Board',
    subtitle: 'E-Cell & Leadership',
    icon: Users,
    accentColor: '#8B5CF6', // Lavender
    glowColor: 'rgba(139, 92, 246, 0.15)',
    brief: 'Growth through collaboration. Operating as a founder mind, organizing initiatives, and learning from active communities beyond the classroom.',
    details: 'Active member of E-Cell & CodeCraft, coordinating engineering hackathons, tech panels, and collaborative learning cohorts.',
    skills: ['E-Cell Efficacy', 'CodeCraft Leadership', 'Coordination']
  },
  {
    id: 6,
    colSpan: 'col-span-12 md:col-span-7 h-[420px]',
    year: '2026',
    title: 'AI Experiment Table',
    subtitle: 'Intelligent Systems',
    icon: Brain,
    accentColor: '#E5A8A6', // Rose Gold
    glowColor: 'rgba(229, 168, 166, 0.15)',
    brief: 'Synthesizing advanced AI models, LLM agents, and vector indexes to orchestrate highly responsive cognitive products.',
    details: 'Engineering multi-stage semantic vector RAG indexes, agent tool pipelines, host integrations via MCP, and context orchestrations.',
    skills: ['LLM Orchestration', 'RAG Retrieval', 'MCP Servers']
  },
  {
    id: 7,
    colSpan: 'col-span-12 md:col-span-8 h-[440px]',
    year: '2026',
    title: 'CTO Blueprint Wall',
    subtitle: 'Startup System Architecture',
    icon: Map,
    accentColor: '#8B5CF6', // Lavender
    glowColor: 'rgba(139, 92, 246, 0.15)',
    brief: 'Learning how scalable products, structured engineering teams, resilient server architectures, and metrics dashboards come together.',
    details: 'Synthesizing strategic engineering blueprints: optimizing relational PostgreSQL, microservice API clusters, and active systems monitoring.',
    skills: ['System Architectures', 'Startup Product Mind', 'Scalable Pipelines']
  },
  {
    id: 8,
    colSpan: 'col-span-12 md:col-span-4 h-[440px]',
    year: 'Future',
    title: 'Future Sketchbook',
    subtitle: 'Founder Ambitions',
    icon: Sunset,
    accentColor: '#D4AF37', // Gold
    glowColor: 'rgba(212, 175, 55, 0.15)',
    brief: 'The journey is only beginning. Designing toward becoming a successful product founder and creating highly impactful tech architectures.',
    details: 'Conceptualizing next-generation systems, incubating automated AI platforms, and committing to lifelong builder development.',
    skills: ['Founder Synthetics', 'Scale Innovations', 'Lifetime Builder']
  }
];

/* ──────────────────────────────────────────────────────────
   INDIVIDUAL WORKSPACE OBJECT MICRO-SIMULATIONS
   ────────────────────────────────────────────────────────── */

// Object 1: The First Notebook - Hand-sketched notebook & auto-typer
const NotebookSimulation = ({ active }: { active: boolean }) => {
  const [typedCode, setTypedCode] = useState<string>('');
  const fullText = `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`;

  useEffect(() => {
    if (!active) {
      setTypedCode('');
      return;
    }
    let idx = 0;
    const interval = setInterval(() => {
      setTypedCode(fullText.substring(0, idx));
      idx++;
      if (idx > fullText.length) {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="relative w-full h-32 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 flex flex-col overflow-hidden font-mono text-[9px] text-luxury-charcoal p-3 select-none">
      <div className="flex items-center gap-1.5 border-b border-luxury-beige/35 pb-1.5 mb-2">
        <Terminal className="w-3 h-3 text-luxury-gold" />
        <span className="text-[8px] font-bold text-luxury-muted">compiler_entry.cpp</span>
      </div>
      <div className="flex-1 whitespace-pre leading-relaxed text-left opacity-90 overflow-hidden font-mono">
        {typedCode}
        <span className="inline-block w-1.5 h-3 bg-luxury-gold ml-0.5 animate-[blink_1s_steps(2,start)_infinite]" />
      </div>
    </div>
  );
};

// Object 2: The Browser Window - Floating wireframe loaders
const BrowserSimulation = ({ active }: { active: boolean }) => {
  const [loadProgress, setLoadProgress] = useState<number>(0);

  useEffect(() => {
    if (!active) {
      setLoadProgress(0);
      return;
    }
    let prg = 0;
    const timer = setInterval(() => {
      prg += 2;
      if (prg > 100) {
        prg = 100;
        clearInterval(timer);
      }
      setLoadProgress(prg);
    }, 20);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <div className="relative w-full h-[140px] bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 flex flex-col overflow-hidden">
      {/* Browser Bar */}
      <div className="flex items-center justify-between bg-white border-b border-luxury-beige/50 px-3 py-2 z-10">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
        </div>
        <div className="w-1/2 bg-luxury-charcoal/5 rounded px-2 py-0.5 text-[7px] text-luxury-muted text-center font-mono">
          https://piyusha.dev/sandbox
        </div>
        <div className="w-3" />
      </div>

      {/* Progress load bar */}
      <div 
        className="h-[2px] bg-luxury-lavender transition-all duration-100 z-10 self-start"
        style={{ width: `${loadProgress}%` }}
      />

      {/* Wireframe components load-in */}
      <div className="flex-1 p-3 flex gap-2 relative bg-luxury-cream/35">
        <AnimatePresence>
          {loadProgress >= 40 && (
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-1/3 bg-white border border-luxury-beige rounded-md shadow-2xs p-1.5 flex flex-col gap-1 text-left"
            >
              <div className="w-8 h-2 bg-luxury-lavender/30 rounded-2xs" />
              <div className="w-full h-1 bg-luxury-charcoal/10 rounded-2xs" />
              <div className="w-8 h-1 bg-luxury-charcoal/10 rounded-2xs" />
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {loadProgress >= 70 && (
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex-1 bg-white border border-luxury-gold/25 rounded-md shadow-2xs p-1.5 flex flex-col justify-between text-left"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-2.5 bg-luxury-gold/20 rounded-xs" />
                <Star className="w-2 h-2 text-luxury-gold fill-luxury-gold" />
              </div>
              <div className="w-full h-0.5 bg-luxury-charcoal/5 rounded-xs" />
              <div className="w-full h-0.5 bg-luxury-charcoal/5 rounded-xs" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Object 3: The Launch Pad - Git commits & Rocket Ignite particles
const LaunchPadSimulation = ({ active }: { active: boolean }) => {
  return (
    <div className="relative w-full h-[130px] bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 flex items-center justify-between px-4 overflow-hidden">
      {/* Dynamic Git timeline track */}
      <div className="flex flex-col gap-2 relative z-10 w-2/5">
        <span className="text-[7.5px] font-extrabold text-luxury-muted font-mono uppercase tracking-widest text-left">Deploy Pipeline</span>
        <div className="space-y-1.5 text-[8.5px] font-mono text-left pl-1">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span className="text-luxury-charcoal font-bold">git push main</span>
          </div>
          <div className="flex items-center gap-1.5">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <RefreshCw className="w-3 h-3 text-luxury-rose" />
            </motion.div>
            <span className="text-luxury-muted">building_prod...</span>
          </div>
        </div>
      </div>

      {/* Pulsing launch platform core */}
      <div className="relative w-16 h-16 rounded-full bg-white border border-luxury-beige shadow-xs flex flex-col items-center justify-center z-10">
        <Flame 
          className={`w-6 h-6 transition-all duration-300 ${
            active ? 'text-orange-500 scale-110 drop-shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 'text-luxury-beige'
          }`} 
        />
        
        {/* Soft flame particle glow */}
        {active && (
          <div className="absolute bottom-1 w-2 h-2 rounded-full bg-orange-400 animate-ping" />
        )}
      </div>

      {/* Orbiting particles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {active && (
          <>
            <circle r="1.5" fill="#E5A8A6">
              <animateMotion path="M 120,40 C 130,10 180,20 180,60 C 180,100 130,90 120,40" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle r="1.5" fill="#FAF7F2">
              <animateMotion path="M 180,80 C 140,110 110,80 140,50 C 170,20 190,50 180,80" dur="3.2s" repeatCount="indefinite" />
            </circle>
          </>
        )}
      </svg>
    </div>
  );
};

// Object 4: Hackathon Desk - digital countdown and Confetti shimmer triggers
const HackathonSimulation = ({ active }: { active: boolean }) => {
  const [seconds, setSeconds] = useState<number>(58);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 59));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-32 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex flex-col justify-between p-3 select-none">
      {/* Trophies metadata */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5">
          <GraduationCap className="w-3.5 h-3.5 text-luxury-gold" />
          <span className="text-[8.5px] font-extrabold uppercase font-mono tracking-widest text-luxury-charcoal">HACKATHON CLOCK</span>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-[8px] font-bold text-red-500 font-mono tracking-widest uppercase">
          LIVE SUBMIT
        </div>
      </div>

      {/* Visual countdown dashboard */}
      <div className="my-1.5 flex items-center justify-center gap-1 z-10">
        <div className="bg-white border border-luxury-beige rounded px-2 py-1 font-mono text-sm font-extrabold text-luxury-charcoal shadow-2xs">00</div>
        <span className="font-mono text-xs font-bold text-luxury-muted">:</span>
        <div className="bg-white border border-luxury-beige rounded px-2 py-1 font-mono text-sm font-extrabold text-luxury-charcoal shadow-2xs">24</div>
        <span className="font-mono text-xs font-bold text-luxury-muted">:</span>
        <div className="bg-white border border-luxury-beige rounded px-2 py-1 font-mono text-sm font-extrabold text-luxury-charcoal shadow-2xs">
          {seconds < 10 ? `0${seconds}` : seconds}
        </div>
      </div>

      {/* Interactive confettis on hover */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {active && 
          Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 200 + 20, 
                y: 110, 
                opacity: 0, 
                scale: Math.random() * 0.5 + 0.5 
              }}
              animate={{ 
                y: [-10, -50], 
                opacity: [0, 1, 1, 0],
                x: `+=${Math.random() * 15 - 7.5}`
              }}
              transition={{
                duration: Math.random() * 1.5 + 1.2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeOut'
              }}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: i % 2 === 0 ? '#D4AF37' : '#8B5CF6' }}
            />
          ))
        }
      </div>

      <div className="text-[7.5px] font-mono text-luxury-muted text-left border-t border-luxury-beige/35 pt-1.5 flex justify-between z-10">
        <span>AI Engine deployment</span>
        <span className="font-bold text-luxury-gold">TOP 25 Rank achieved</span>
      </div>
    </div>
  );
};

// Object 5: Community Board - polaroid mesh networks
const CommunitySimulation = ({ active }: { active: boolean }) => {
  return (
    <div className="relative w-full h-[130px] bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex items-center justify-center select-none">
      
      {/* Network path connections wireframe */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <line x1="28%" y1="50%" x2="72%" y2="50%" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
        <line x1="28%" y1="50%" x2="50%" y2="25%" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
        <line x1="72%" y1="50%" x2="50%" y2="25%" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />

        {active && (
          <>
            <line x1="28%" y1="50%" x2="72%" y2="50%" stroke="#8B5CF6" strokeWidth="1.2" strokeDasharray="4,4" className="animate-[dash_6s_linear_infinite]" />
            <line x1="28%" y1="50%" x2="50%" y2="25%" stroke="#8B5CF6" strokeWidth="1.2" strokeDasharray="4,4" className="animate-[dash_5s_linear_infinite]" />
          </>
        )}
      </svg>

      {/* Node 1: CodeCraft */}
      <motion.div
        animate={active ? { scale: 1.05 } : { scale: 1 }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white border border-luxury-beige rounded shadow-2xs z-10 flex flex-col p-1 items-center justify-center text-center"
      >
        <div className="w-5 h-5 rounded-full bg-luxury-lavender/10 flex items-center justify-center mb-1">
          <Code className="w-2.5 h-2.5 text-luxury-lavender" />
        </div>
        <span className="text-[6.5px] font-extrabold text-luxury-charcoal uppercase leading-none font-mono">CodeCraft</span>
      </motion.div>

      {/* Node 2: E-Cell */}
      <motion.div
        animate={active ? { scale: 1.05 } : { scale: 1 }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white border border-luxury-beige rounded shadow-2xs z-10 flex flex-col p-1 items-center justify-center text-center"
      >
        <div className="w-5 h-5 rounded-full bg-luxury-gold/10 flex items-center justify-center mb-1">
          <Sparkles className="w-2.5 h-2.5 text-luxury-gold" />
        </div>
        <span className="text-[6.5px] font-extrabold text-luxury-charcoal uppercase leading-none font-mono">E-Cell</span>
      </motion.div>

      {/* Node 3: Center community cohort */}
      <motion.div
        animate={active ? { y: -2, scale: 1.08 } : { y: 0, scale: 1 }}
        className="absolute top-3 w-16 h-10 bg-white border border-luxury-rose/30 rounded shadow-xs z-20 flex flex-col p-1 items-center justify-center text-center"
      >
        <span className="text-[6px] font-extrabold text-luxury-muted uppercase font-sans">Organized</span>
        <span className="text-[7.5px] font-bold text-luxury-charcoal mt-0.5 leading-none">200+ Cohorts</span>
      </motion.div>
      
    </div>
  );
};

// Object 6: AI Experiment Table - Holographic Vector retrieval flows
const AIExperimentSimulation = ({ active }: { active: boolean }) => {
  return (
    <div className="relative w-full h-[130px] bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex items-center justify-between px-3 select-none">
      
      {/* Central host mind */}
      <div className="flex flex-col items-center justify-center bg-white border border-luxury-rose/25 w-12 h-12 rounded-lg shadow-2xs z-10">
        <Cpu className="w-4 h-4 text-luxury-rose animate-pulse" />
        <span className="text-[6px] font-bold text-luxury-muted uppercase mt-0.5 font-mono">LLM Host</span>
      </div>

      {/* Traveling context packets */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <path d="M 120,40 Q 90,65 50,65" fill="none" stroke="rgba(229, 168, 166, 0.15)" strokeWidth="1" />
        <path d="M 120,80 Q 90,65 50,65" fill="none" stroke="rgba(229, 168, 166, 0.15)" strokeWidth="1" />

        {active && (
          <>
            <circle r="2" fill="#E5A8A6">
              <animateMotion path="M 120,40 Q 90,65 50,65" dur="1.8s" repeatCount="indefinite" />
            </circle>
            <circle r="2" fill="#8B5CF6">
              <animateMotion path="M 120,80 Q 90,65 50,65" dur="2.2s" repeatCount="indefinite" />
            </circle>
          </>
        )}
      </svg>

      {/* Vector/Context stores satellite */}
      <div className="flex flex-col gap-2.5 z-10">
        <div className="flex items-center gap-1 px-1.5 py-0.5 bg-white border border-luxury-beige rounded-sm shadow-3xs">
          <Database className="w-2.5 h-2.5 text-luxury-rose" />
          <span className="text-[6.5px] font-bold font-mono text-luxury-charcoal">vector_db</span>
        </div>
        <div className="flex items-center gap-1 px-1.5 py-0.5 bg-white border border-luxury-beige rounded-sm shadow-3xs">
          <Network className="w-2.5 h-2.5 text-luxury-rose" />
          <span className="text-[6.5px] font-bold font-mono text-luxury-charcoal">mcp_tools</span>
        </div>
      </div>
      
    </div>
  );
};

// Object 7: CTO Blueprint Wall - Architectural unfold grids
const BlueprintSimulation = ({ active }: { active: boolean }) => {
  return (
    <div className="relative w-full h-[140px] bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex items-center justify-between px-3 select-none">
      
      {/* Architectural blueprint vector canvas grids */}
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

      {/* Interacting Blueprint blocks */}
      <div className="flex flex-col gap-2.5 w-2/5 z-10">
        <span className="text-[7px] font-extrabold text-luxury-muted font-mono uppercase tracking-widest text-left">CTO Schemas</span>
        <div className="w-full bg-white border border-luxury-beige rounded p-1.5 flex flex-col gap-0.5 text-left shadow-3xs">
          <div className="w-full h-1 bg-luxury-lavender/35 rounded-xs" />
          <div className="w-10 h-0.5 bg-luxury-charcoal/10 rounded-xs" />
          <div className="w-6 h-0.5 bg-luxury-charcoal/10 rounded-xs" />
        </div>
      </div>

      {/* SVG drawing lines on hover */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {active && (
          <path 
            d="M 100,20 L 140,65 L 180,20 L 140,110" 
            fill="none" 
            stroke="#8B5CF6" 
            strokeWidth="0.8"
            strokeDasharray="60"
            strokeDashoffset="60"
            className="animate-[dash_2.5s_ease-in-out_infinite]"
          />
        )}
      </svg>

      {/* Systems rehydration metrics card */}
      <motion.div
        animate={active ? { scale: 1.05 } : { scale: 1 }}
        className="w-[100px] bg-white border border-luxury-gold/30 rounded-md p-2 shadow-xs text-left z-10 flex flex-col gap-1.5"
      >
        <span className="text-[6.5px] font-extrabold text-luxury-gold uppercase tracking-wider font-mono block">Relational Cache</span>
        <div className="space-y-0.5">
          <div className="flex justify-between text-[7px] font-bold text-luxury-charcoal leading-none">
            <span>Pooling</span>
            <span className="text-luxury-gold">Active</span>
          </div>
          <div className="w-full h-1 bg-luxury-charcoal/5 rounded-xs overflow-hidden">
            <div className="w-4/5 h-full bg-luxury-gold" />
          </div>
        </div>
      </motion.div>
      
    </div>
  );
};

// Object 8: Future Sketchbook - skyline outline rapidly lighting up
const SketchbookSimulation = ({ active }: { active: boolean }) => {
  return (
    <div className="relative w-full h-32 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex items-end justify-center select-none p-2">
      
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] bg-[size:8px_8px] pointer-events-none" />

      {/* SVG Outline City Skyline */}
      <svg className="w-full h-20 overflow-visible relative z-10" viewBox="0 0 100 50" preserveAspectRatio="none">
        {/* Wireframe Skyline background paths */}
        <path d="M 0,50 L 10,40 L 10,20 L 22,20 L 22,50 M 22,50 L 30,35 L 30,10 L 42,10 L 42,50 M 42,50 L 50,45 L 50,15 L 62,15 L 62,50 M 62,50 L 70,30 L 70,5 L 85,5 L 85,50 M 85,50 L 92,38 L 92,25 L 100,25" fill="none" stroke="rgba(28,25,23,0.15)" strokeWidth="0.8" />

        {/* Lit overlays on hover */}
        {active && (
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            d="M 0,50 L 10,40 L 10,20 L 22,20 L 22,50 M 22,50 L 30,35 L 30,10 L 42,10 L 42,50 M 42,50 L 50,45 L 50,15 L 62,15 L 62,50 M 62,50 L 70,30 L 70,5 L 85,5 L 85,50 M 85,50 L 92,38 L 92,25 L 100,25" 
            fill="none" 
            stroke="#D4AF37" 
            strokeWidth="1.2" 
          />
        )}
      </svg>

      {/* Concentric ambient sun glow */}
      <div 
        className={`absolute bottom-[-15px] w-24 h-24 rounded-full bg-luxury-gold/5 blur-[20px] transition-all duration-500 z-0 ${
          active ? 'opacity-100 scale-120' : 'opacity-40'
        }`} 
      />
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
   MAIN WORKSHOP COMPONENT
   ────────────────────────────────────────────────────────── */

export default function Workshop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  useEffect(() => {
    // Parallax scrolling entry animation for Bento items using GSAP ScrollTrigger
    const cards = containerRef.current?.querySelectorAll('.bento-card-wrapper');
    if (!cards) return;

    cards.forEach((card, idx) => {
      // Alternate offsets to simulate a slow exploratory parallax camera movement
      const speedOffset = idx % 2 === 0 ? 30 : -30;
      
      gsap.fromTo(card,
        { 
          y: speedOffset + 40, 
          opacity: 0,
          scale: 0.96
        },
        {
          y: speedOffset - 30, // slow float up/down driven by scrub
          opacity: 1,
          scale: 1,
          ease: 'sine.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            end: 'bottom 50%',
            scrub: 1.5,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (containerRef.current?.contains(trigger.trigger as Node)) {
          trigger.kill();
        }
      });
    };
  }, []);

  // Dispatch appropriate simulation render
  const renderItemSimulation = (id: number, isHovered: boolean) => {
    switch (id) {
      case 1:
        return <NotebookSimulation active={isHovered} />;
      case 2:
        return <BrowserSimulation active={isHovered} />;
      case 3:
        return <LaunchPadSimulation active={isHovered} />;
      case 4:
        return <HackathonSimulation active={isHovered} />;
      case 5:
        return <CommunitySimulation active={isHovered} />;
      case 6:
        return <AIExperimentSimulation active={isHovered} />;
      case 7:
        return <BlueprintSimulation active={isHovered} />;
      case 8:
        return <SketchbookSimulation active={isHovered} />;
      default:
        return null;
    }
  };

  return (
    <section
      id="workshop"
      ref={containerRef}
      className="w-full py-28 md:py-36 bg-luxury-ivory text-luxury-charcoal relative overflow-hidden border-t border-luxury-beige/35"
    >
      {/* Prisma vectors/noise styling */}
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.25] mix-blend-overlay z-0" />

      {/* Atmospheric light glows guide layout */}
      <div className="absolute top-1/4 left-1/10 w-[450px] h-[450px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/5 right-1/10 w-[500px] h-[500px] bg-luxury-lavender/5 blur-[130px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col items-center w-full">
        
        {/* Immersive Editorial Header */}
        <div className="max-w-xl text-center space-y-4 mb-20 md:mb-24">
          <div className="flex items-center justify-center gap-2">
            <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-2.5 py-1 rounded-md bg-luxury-gold/5 border border-luxury-gold/15 shadow-2xs">
              03
            </span>
            <span className="text-xs uppercase tracking-widest font-extrabold text-luxury-muted">
              THE WORKSPACE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 text-gradient-editorial">
            Inside The Workshop.
          </h2>

          <p className="text-sm sm:text-base text-luxury-muted leading-relaxed font-sans m-0">
            Every project starts as curiosity, experiments, failures, ideas, and countless hours of building. Welcome inside the place where concepts become realities.
          </p>
        </div>

        {/* Bento Grid Suspended Masonry */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 w-full max-w-6xl mx-auto">
          {bentoItems.map((item) => {
            const IconComponent = item.icon;
            const isHovered = hoveredNode === item.id;

            return (
              <div
                key={item.id}
                className={`bento-card-wrapper ${item.colSpan} flex flex-col justify-stretch`}
                onMouseEnter={() => setHoveredNode(item.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div
                  className={`editorial-card flex-1 bg-white/95 backdrop-blur-md rounded-2xl p-6 border text-left select-none relative overflow-hidden transition-all duration-400 flex flex-col justify-between ${
                    isHovered
                      ? 'border-luxury-gold/25 shadow-md scale-[1.01] -translate-y-1'
                      : 'border-luxury-beige/65 shadow-2xs'
                  }`}
                  style={{
                    boxShadow: isHovered 
                      ? `0 16px 40px -10px ${item.glowColor}` 
                      : '0 2px 8px rgba(28,25,23,0.015)'
                  }}
                >
                  {/* Accent visual border top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? item.accentColor : '#E1E0CC',
                      opacity: isHovered ? 1 : 0.4
                    }}
                  />

                  {/* Header Row */}
                  <div className="flex items-center justify-between w-full mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-luxury-gold bg-luxury-gold/5 px-2.5 py-0.5 border border-luxury-gold/15 rounded-md">
                        {item.year}
                      </span>
                      <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-luxury-muted">
                        {item.subtitle}
                      </span>
                    </div>

                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center border border-luxury-beige transition-colors duration-300"
                      style={{
                        backgroundColor: isHovered ? `${item.accentColor}10` : 'transparent',
                        borderColor: isHovered ? `${item.accentColor}30` : '#E1E0CC',
                        color: isHovered ? item.accentColor : '#78716C'
                      }}
                    >
                      <IconComponent className="w-4 h-4 transition-colors duration-300" />
                    </span>
                  </div>

                  {/* Title & Core brief */}
                  <div className="space-y-1.5 text-left mb-4">
                    <h3 className="text-base font-extrabold font-cabinet text-luxury-charcoal tracking-tight leading-snug m-0">
                      {item.title}
                    </h3>
                    <p className="text-[11.5px] text-luxury-muted leading-relaxed font-sans m-0">
                      {item.brief}
                    </p>
                  </div>

                  {/* Micro Visual mechanism */}
                  <div className="w-full relative mb-4">
                    {renderItemSimulation(item.id, isHovered)}
                  </div>

                  {/* Expand panel collapsible details */}
                  <div className="space-y-3.5 border-t border-luxury-beige/35 pt-4 w-full text-left">
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 0.95 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="overflow-hidden text-[10px] text-luxury-muted font-sans leading-relaxed mb-1"
                        >
                          {item.details}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-1.5 w-full">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[9px] font-bold text-luxury-charcoal bg-luxury-charcoal/5 px-2.5 py-0.5 rounded-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transition Bridge leading to Featured Projects */}
        <div className="w-full max-w-xl text-center mt-24 md:mt-28 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-luxury-gold justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-ping" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest font-mono">WORKSHOP ACTIVE REALITY</span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0">
            Synthesizing workshop ideas into production.
          </h3>

          <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed max-w-sm mx-auto m-0">
            A creative workshop is evaluated by what it finishes. Discover the real systems, products, and codebases emerging from inside the studio.
          </p>

          <div className="pt-4 flex justify-center">
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5 rounded-full bg-luxury-charcoal hover:bg-luxury-charcoal/90 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider py-2.5 pl-6 pr-3.5 shadow-md transition-all duration-300 hover:gap-3"
            >
              Step Into The Gallery (Featured Projects)
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white transition-transform group-hover:scale-105">
                <ArrowRight className="h-2.5 w-2.5 text-luxury-charcoal" />
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
