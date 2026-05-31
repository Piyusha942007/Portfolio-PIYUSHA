import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Cpu, Network, Landmark } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  date: string;
  institution?: string;
  desc: string[];
  technologies: string[];
  link: string;
  accentColor: string;
  accentGlow: string;
  buttonText: string;
}

const projectsData: ProjectItem[] = [
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    category: 'Ambassador Automation',
    date: 'Apr 2026',
    institution: 'Full-Stack Platform',
    desc: [
      'Built a full-stack platform to automate Campus Ambassador program management for organizations and startups.',
      'Developed features including ambassador onboarding, task management, leaderboard tracking, badge systems, analytics dashboard, and proof submission workflows.',
      'Integrated Google Drive API for automated proof uploads and Google Gemini AI for GitHub profile analysis.',
      'Implemented JWT authentication, role-based access control, MongoDB database integration, and REST APIs using Node.js and Express.js.',
      'Designed responsive frontend interfaces using React, Tailwind CSS, and shadcn/ui.'
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'Drive API', 'Tailwind CSS', 'shadcn/ui'],
    link: 'https://campusconnect-tau-lac.vercel.app/',
    accentColor: '#E5A8A6', // Rose Gold
    accentGlow: 'rgba(229, 168, 166, 0.15)',
    buttonText: 'View Project'
  },
  {
    id: 'arthika',
    title: 'Arthika',
    category: 'Financial Empowerment',
    date: 'Jun 2025 - Present',
    institution: 'CEP Poster Competition (1st Rank)',
    desc: [
      'Built a social-impact platform aimed at helping rural women gain direct access to their earnings and financial independence.',
      'Focused on solving real-world gender and accessibility challenges through user-centric design.',
      'Secured 1st Rank in CEP Poster Competition for innovation and impact.'
    ],
    technologies: ['React', 'User-Centric Design', 'Financial Independence', 'Impact Tech'],
    link: 'https://arthika-pearl.vercel.app',
    accentColor: '#D4AF37', // Gold
    accentGlow: 'rgba(212, 175, 55, 0.15)',
    buttonText: 'View Live'
  },
  {
    id: 'breathesafe-ai',
    title: 'BreatheSafe',
    category: 'Environmental Healthcare',
    date: 'Sep 2025 - Jan 2026',
    institution: 'International Hackathon Finalist',
    desc: [
      'Built an AI-powered environmental health platform to monitor air quality and predict respiratory health risks.',
      'Developed features focused on proactive health awareness and safer breathing decisions using real-time environmental insights.',
      'Worked on responsive frontend interfaces and backend integration for seamless user interaction.',
      'Collaborated in an international hackathon environment to design scalable and impactful healthcare technology solutions.',
      'Selected as an International Hackathon Finalist, Top 25 among 1000+ participating teams.'
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'AI Predictions', 'Real-time AQI'],
    link: 'https://github.com/Piyusha942007',
    accentColor: '#8B5CF6', // Strategic Lavender
    accentGlow: 'rgba(139, 92, 246, 0.15)',
    buttonText: 'View Project'
  },
  {
    id: 'ecell',
    title: 'E-Cell',
    category: 'Entrepreneurship Cell',
    date: '2025 - 2026',
    institution: 'Official College Website',
    desc: [
      'Designed and developed the official website for the college Entrepreneurship Cell.',
      'Implemented responsive UI components and structured event related content.',
      'Worked on frontend development and user experience optimization.'
    ],
    technologies: ['React', 'Responsive UI', 'Frontend', 'UX Optimization', 'Event Content'],
    link: 'https://pccoer-ecell.vercel.app/',
    accentColor: '#0ea5e9',
    accentGlow: 'rgba(14, 165, 233, 0.15)',
    buttonText: 'View Project'
  },
  {
    id: 'myhrsg',
    title: 'MyHRSG',
    category: 'HR Community Platform',
    date: '2025',
    institution: 'Community Website',
    desc: [
      'Developed a responsive website for an HR professionals community platform.',
      'Worked on frontend interface development and user-friendly web layouts.',
      'Improved website responsiveness and overall user experience across devices.'
    ],
    technologies: ['Responsive Design', 'Frontend', 'Web Layouts', 'User Experience'],
    link: 'https://myhrsg.org',
    accentColor: '#D97706', // Warm Amber
    accentGlow: 'rgba(217, 119, 6, 0.15)',
    buttonText: 'View Project'
  }
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Cinematic fade-up entry ScrollTrigger stagger
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      gsap.fromTo('#projects .fade-up-element',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Inline programmatic high-fidelity SVG showcases for each card
  const renderVisualShowcase = (id: string, hovered: boolean) => {
    switch (id) {
      case 'arthika':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-luxury-cream to-[#FAF7F2] border border-luxury-beige/35 rounded-2xl shadow-3xs overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/30 pb-2.5 z-10">
              <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <Landmark className="w-3 h-3 text-luxury-gold" /> Arthika Gateway
              </span>
              <span className="text-[8px] font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded font-extrabold border border-emerald-500/15">
                SECURE GATEWAY
              </span>
            </div>
            
            {/* Golden dashboard preview */}
            <div className="my-auto space-y-3 z-10">
              <div className="flex items-baseline justify-between select-none">
                <span className="text-[9px] font-mono text-stone-400">Total Asset Index</span>
                <span className="text-sm font-cabinet font-extrabold text-luxury-charcoal">$48,250.00</span>
              </div>
              
              {/* Mini gold polyline asset curve */}
              <div className="h-10 w-full flex items-end">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <path
                    d="M 0,38 Q 15,28 30,32 T 60,12 T 90,8 L 100,5"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="transition-all duration-700"
                    style={{ strokeDasharray: '300', strokeDashoffset: hovered ? 0 : 300 }}
                  />
                  <path
                    d="M 0,38 Q 15,28 30,32 T 60,12 T 90,8 L 100,5 L 100,40 L 0,40 Z"
                    fill="url(#gold-area-gradient)"
                    opacity="0.06"
                  />
                  <defs>
                    <linearGradient id="gold-area-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#FAF7F2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/80 border border-luxury-beige/30 p-2 rounded-xl text-left">
                  <span className="text-[7.5px] font-mono text-stone-400 block leading-none">SAVINGS ACCRUED</span>
                  <span className="text-[10px] font-cabinet font-extrabold text-stone-700 mt-1 block">85.4% Target</span>
                </div>
                <div className="bg-white/80 border border-luxury-beige/30 p-2 rounded-xl text-left">
                  <span className="text-[7.5px] font-mono text-stone-400 block leading-none">RISK ASSESSMENT</span>
                  <span className="text-[10px] font-cabinet font-extrabold text-emerald-600 mt-1 block">Low Profile</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-400 border-t border-luxury-beige/20 pt-2 z-10 select-none">
              <span>Financial telemetry Unified</span>
              <span className="text-luxury-gold font-bold">Arthika v2.1</span>
            </div>
          </div>
        );
      case 'breathesafe-ai':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-luxury-cream to-[#FAF7F2] border border-luxury-beige/35 rounded-2xl shadow-3xs overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/30 pb-2.5 z-10">
              <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <Cpu className="w-3 h-3 text-luxury-lavender" /> BreatheSafeAI Core
              </span>
              <span className="text-[8px] font-mono text-luxury-lavender bg-luxury-lavender/5 px-2 py-0.5 rounded font-extrabold border border-luxury-lavender/10">
                SAFETY LIVE
              </span>
            </div>
            
            {/* AI scoring parameters preview */}
            <div className="my-auto space-y-2 z-10 text-left">
              <span className="text-[7.5px] font-mono text-stone-400 block select-none uppercase">Respiratory Risk Assessment</span>
              
              <div className="space-y-1.5">
                <div className="bg-white/80 border border-luxury-beige/30 px-2.5 py-1.5 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-luxury-lavender" />
                    <span className="text-[9px] font-mono text-stone-600 font-bold">Air Quality Index</span>
                  </div>
                  <span className="text-[10px] font-mono font-extrabold text-stone-700">92% Clean</span>
                </div>
                
                <div className="bg-white/80 border border-luxury-beige/30 px-2.5 py-1.5 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-luxury-lavender animate-pulse" />
                    <span className="text-[9px] font-mono text-stone-600 font-bold">Predictive Risk Level</span>
                  </div>
                  <span className="text-[10px] font-mono font-extrabold text-luxury-lavender font-bold">Low Risk</span>
                </div>
              </div>

              {/* Glowing evaluation bar */}
              <div className="h-1.5 w-full bg-stone-200/50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-luxury-lavender transition-all duration-[1000ms] rounded-full"
                  style={{ width: hovered ? '92%' : '15%' }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-400 border-t border-luxury-beige/20 pt-2 z-10 select-none">
              <span>Healthcare environmental metrics</span>
              <span className="text-luxury-lavender font-bold">BreatheSafe v1.0</span>
            </div>
          </div>
        );
      case 'campus-connect':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-luxury-cream to-[#FAF7F2] border border-luxury-beige/35 rounded-2xl shadow-3xs overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(229,168,166,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(229,168,166,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/30 pb-2.5 z-10">
              <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <Network className="w-3 h-3 text-luxury-rose" /> Ambassador Network Mesh
              </span>
              <div className="flex items-center gap-1 text-[7px] font-mono text-emerald-600 font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" /> CORE READY
              </div>
            </div>
            
            {/* Agent Node Graph vector layout */}
            <div className="my-auto relative flex items-center justify-center select-none h-16 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                {/* Connecting pipeline path */}
                <path
                  d="M 12,20 L 35,20 L 65,20 L 88,20"
                  fill="none"
                  stroke="#E5A8A6"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  className="animate-[dash_6s_linear_infinite]"
                  style={{ animationPlayState: hovered ? 'running' : 'paused' }}
                />
                
                {/* Interactive Node Rings */}
                <circle cx="12" cy="20" r="5" fill="#FFFDF9" stroke="#E5A8A6" strokeWidth="1.5" />
                <circle cx="12" cy="20" r="1.5" fill="#E5A8A6" />
                
                <circle cx="50" cy="20" r="7" fill="#FFFDF9" stroke="#E5A8A6" strokeWidth="1.5" className="animate-pulse" />
                <circle cx="50" cy="20" r="2.5" fill="#E5A8A6" />
                
                <circle cx="88" cy="20" r="5" fill="#FFFDF9" stroke="#E5A8A6" strokeWidth="1.5" />
                <circle cx="88" cy="20" r="1.5" fill="#E5A8A6" />

                {/* Node Text tags */}
                <text x="12" y="32" fontSize="5" fontFamily="monospace" fill="#78716C" textAnchor="middle" fontWeight="bold">REP</text>
                <text x="50" y="34" fontSize="5" fontFamily="monospace" fill="#E5A8A6" textAnchor="middle" fontWeight="extrabold">GEMINI AI</text>
                <text x="88" y="32" fontSize="5" fontFamily="monospace" fill="#78716C" textAnchor="middle" fontWeight="bold">DRIVE API</text>
              </svg>
              
              {/* CSS animations inline injection */}
              <style>{`
                @keyframes dash {
                  to {
                    stroke-dashoffset: -40;
                  }
                }
              `}</style>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-400 border-t border-luxury-beige/20 pt-2 z-10 select-none">
              <span>Onboarding, workflows & uploads</span>
              <span className="text-luxury-rose font-bold">Campus Connect</span>
            </div>
          </div>
        );
      case 'ecell':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-luxury-cream to-[#FAF7F2] border border-luxury-beige/35 rounded-2xl shadow-3xs overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,165,233,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/30 pb-2.5 z-10">
              <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <Network className="w-3 h-3 text-sky-500" /> E-Cell Event Grid
              </span>
              <span className="text-[8px] font-mono text-sky-600 bg-sky-500/10 px-2 py-0.5 rounded font-extrabold border border-sky-500/15">
                SITE LIVE
              </span>
            </div>
            
            {/* Event website showcase */}
            <div className="my-auto relative flex items-center justify-center select-none h-16 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                <rect x="12" y="8" width="76" height="24" rx="4" fill="#FFFDF9" stroke="#0ea5e9" strokeWidth="1.3" />
                <rect x="18" y="14" width={hovered ? "30" : "12"} height="3" rx="1.5" fill="#0ea5e9" opacity="0.7" className="transition-all duration-500" />
                <rect x="18" y="21" width="18" height="3" rx="1.5" fill="#E1E0CC" />
                <rect x="52" y="13" width="22" height="14" rx="3" fill="#FAF7F2" stroke="#0ea5e9" strokeWidth="0.8" />
                <circle cx="80" cy="20" r="4" fill="#FFFDF9" stroke="#0ea5e9" strokeWidth="1.2" className={hovered ? "animate-pulse" : ""} />
                <text x="50" y="37" fontSize="4.5" fontFamily="monospace" fill="#A8A29E" textAnchor="middle">Events, initiatives and founder community</text>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-400 border-t border-luxury-beige/20 pt-2 z-10 select-none">
              <span>Responsive entrepreneurship website</span>
              <span className="text-sky-500 font-bold">E-Cell</span>
            </div>
          </div>
        );
      case 'myhrsg':
        return (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-luxury-cream to-[#FAF7F2] border border-luxury-beige/35 rounded-2xl shadow-3xs overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,113,108,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,113,108,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/30 pb-2.5 z-10">
              <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <Cpu className="w-3 h-3 text-stone-500" /> MyHRSG Community UI
              </span>
              <span className="text-[8px] font-mono text-stone-600 bg-stone-500/10 px-2 py-0.5 rounded font-extrabold border border-stone-500/15">
                RESPONSIVE
              </span>
            </div>
            
            {/* HR community layout diagram */}
            <div className="my-auto relative flex items-center justify-center select-none h-16 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                <rect x="10" y="9" width="80" height="23" rx="4" fill="#FFFDF9" stroke="#78716C" strokeWidth="1.3" />
                <circle cx="23" cy="20" r="6" fill="#FAF7F2" stroke="#78716C" strokeWidth="1.2" className={hovered ? "animate-pulse" : ""} />
                <rect x="36" y="14" width="32" height="3" rx="1.5" fill="#78716C" opacity="0.55" />
                <rect x="36" y="21" width={hovered ? "44" : "18"} height="3" rx="1.5" fill="#D4AF37" opacity="0.7" className="transition-all duration-500" />
                <text x="50" y="37" fontSize="4.5" fontFamily="monospace" fill="#A8A29E" textAnchor="middle">HR professionals community experience</text>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-400 border-t border-luxury-beige/20 pt-2 z-10 select-none">
              <span>Responsive community platform</span>
              <span className="text-stone-500 font-bold">MyHRSG</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      ref={containerRef}
      id="projects"
      className="w-full min-h-screen bg-gradient-to-b from-[#F5EFE2] to-[#FAF7F2] text-luxury-charcoal py-20 px-6 sm:px-12 relative overflow-hidden select-none"
    >
      {/* Editorial Atmos Mesh glow overlays */}
      <div className="absolute top-[30%] right-[5%] w-[420px] h-[420px] rounded-full bg-luxury-gold/3 blur-[110px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[5%] w-[420px] h-[420px] rounded-full bg-luxury-rose/3 blur-[110px] pointer-events-none z-0" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay z-10" />

      {/* Editorial Header */}
      <div className="text-center space-y-3.5 mb-14 relative z-30 fade-up-element">
        <div className="inline-flex items-center gap-2">
          <span className="font-cabinet font-extrabold text-[10px] text-luxury-gold px-2.5 py-0.5 rounded bg-luxury-gold/5 border border-luxury-gold/15 shadow-3xs tracking-wider uppercase">
            04
          </span>
          <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-luxury-muted">
            Showcase Collection
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 bg-gradient-to-r from-luxury-charcoal via-luxury-muted to-luxury-charcoal bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <p className="text-xs sm:text-sm text-stone-500 font-sans max-w-lg mx-auto leading-relaxed m-0 font-light">
          A selection of products, experiments, and systems I've built throughout my journey.
        </p>
      </div>

      {/* Primary Expanding Cards Area */}
      <div className="max-w-7xl mx-auto relative z-30 w-full fade-up-element">
        
        {/* DESKTOP VIEW: Horizontal expanding cards grid (>= 1024px) */}
        <div className="hidden lg:flex flex-row gap-5 h-[600px] w-full items-stretch select-none">
          {projectsData.map((project, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative border rounded-[36px] flex flex-col justify-between overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] p-8 cursor-pointer select-none group text-left"
                style={{
                  flex: isHovered ? '3.4' : '0.6',
                  minWidth: 0,
                  backgroundColor: isHovered ? '#FFFDF9' : 'rgba(255, 253, 249, 0.65)',
                  borderColor: isHovered ? `${project.accentColor}35` : 'rgba(28,25,23,0.05)',
                  boxShadow: isHovered 
                    ? `0 35px 80px -20px rgba(28,25,23,0.06), 0 0 30px ${project.accentGlow}`
                    : '0 8px 30px rgba(28,25,23,0.01)'
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Top: Card Header info (Visible always) */}
                <div className="flex flex-col gap-2 shrink-0 z-10 w-full pr-2">
                  <div className="flex justify-between items-start">
                    <span 
                      className="text-[10px] font-mono font-extrabold uppercase tracking-wider transition-colors duration-500"
                      style={{ color: isHovered ? project.accentColor : '#78716C' }}
                    >
                      {project.category}
                    </span>
                    {isHovered && (
                      <div className="w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center transition-all shadow-sm">
                        <ArrowUpRight className="w-4 h-4 text-[#E1E0CC]" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-2xl font-extrabold font-cabinet tracking-tight text-luxury-charcoal m-0 transition-transform duration-500 group-hover:scale-[1.01]">
                    {project.title}
                  </h3>
                </div>

                {/* Middle: Custom programmatic visual showcase (Fades in beautifully) */}
                <div className="flex-1 w-full flex items-center justify-center my-6 min-h-0 overflow-hidden shrink-0 z-10">
                  <div 
                    className="w-full h-full max-w-sm transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      opacity: isHovered ? 1.0 : 0.22,
                      transform: isHovered ? 'scale(1.02)' : 'scale(0.96)',
                      filter: isHovered ? 'blur(0px)' : 'blur(1.5px)'
                    }}
                  >
                    {renderVisualShowcase(project.id, isHovered)}
                  </div>
                </div>

                {/* Bottom: Project Description & Technology tags (Expands dynamically) */}
                <div className="w-full flex flex-col justify-end shrink-0 z-10">
                  {/* Expanded content section */}
                  <div 
                    className="overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col text-left gap-4"
                    style={{
                      maxHeight: isHovered ? '340px' : '0px',
                      opacity: isHovered ? 1.0 : 0.0,
                      transform: isHovered ? 'translateY(0px)' : 'translateY(15px)'
                    }}
                  >
                    {/* Sleek meta info line */}
                    <div className="flex justify-between items-center text-[10.5px] font-mono text-stone-500 select-none pb-1.5 border-b border-luxury-beige/25">
                      <span className="font-semibold text-stone-600">{project.date}</span>
                      {project.institution && (
                        <span className="bg-stone-100/70 text-stone-600 px-2 py-0.5 rounded font-medium border border-stone-200/35 text-[9.5px]">
                          {project.institution}
                        </span>
                      )}
                    </div>

                    <ul className="text-stone-500 font-sans text-[11.5px] leading-relaxed m-0 pr-4 space-y-1.5 list-disc list-inside">
                      {project.desc.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1 border-t border-luxury-beige/35">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech} 
                          className="text-[9.5px] font-semibold text-luxury-charcoal bg-[#FBF9F4] border border-luxury-beige/50 px-3 py-1.5 rounded-full font-mono shadow-3xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 select-none">
                      <span className="text-[10px] font-mono font-extrabold uppercase text-luxury-gold tracking-widest leading-none">
                        {project.buttonText}
                      </span>
                    </div>
                  </div>

                  {/* Compressed state fallback text (vertical) */}
                  {!isHovered && (
                    <div className="h-6 w-full flex items-center justify-start select-none font-mono text-[9px] font-bold text-stone-400 tracking-widest uppercase transition-opacity duration-300">
                      Hover to Expand
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </div>

        {/* TABLET VIEW: Elegant 3-column grid layout (768px to 1023px) */}
        <div className="hidden md:grid lg:hidden grid-cols-6 gap-6 select-none text-left">
          {projectsData.map((project) => {
            return (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-3 md:col-span-2 bg-white border border-luxury-beige rounded-[32px] p-6 flex flex-col justify-between shadow-xs transition-all duration-300 hover:shadow-lg hover:border-luxury-gold/25 cursor-pointer"
                style={{
                  boxShadow: `0 10px 30px rgba(28,25,23,0.015), 0 0 20px ${project.accentGlow}`
                }}
              >
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono font-extrabold uppercase text-luxury-gold tracking-wider">
                      {project.category}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-stone-400" />
                  </div>
                  <h3 className="text-xl font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0">
                    {project.title}
                  </h3>
                  {/* Sleek subheader for tablet view */}
                  <div className="flex flex-col gap-0.5 text-[9.5px] font-mono text-stone-500 mt-1 pb-1 border-b border-stone-100">
                    <span className="font-semibold">{project.date}</span>
                    {project.institution && (
                      <span className="text-stone-400 text-[8.5px]">{project.institution}</span>
                    )}
                  </div>
                </div>

                <div className="h-32 w-full my-4 shrink-0 overflow-hidden rounded-xl border border-luxury-beige/15">
                  {renderVisualShowcase(project.id, true)}
                </div>

                <div className="space-y-4 text-left">
                  <ul className="text-stone-500 font-sans text-xs leading-relaxed m-0 space-y-1.5 list-disc list-inside">
                    {project.desc.slice(0, 3).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-luxury-beige/35">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[8.5px] font-bold text-luxury-charcoal bg-[#FBF9F4] border border-luxury-beige/50 px-2.5 py-1 rounded-full font-mono shadow-3xs">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[8.5px] font-bold text-stone-400 bg-stone-50 border border-stone-200/40 px-2.5 py-1 rounded-full font-mono shadow-3xs">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* MOBILE VIEW: Vertical accordion expansion (< 768px) */}
        <div className="md:hidden flex flex-col gap-4 w-full select-none text-left">
          {projectsData.map((project, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <div
                key={project.id}
                onClick={() => setHoveredIdx(isHovered ? null : i)}
                className="relative border bg-white rounded-[26px] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer shadow-2xs group text-left"
                style={{
                  height: isHovered ? '380px' : '96px',
                  borderColor: isHovered ? `${project.accentColor}35` : 'rgba(28,25,23,0.05)',
                  boxShadow: isHovered ? `0 15px 35px rgba(28,25,23,0.04), 0 0 20px ${project.accentGlow}` : '0 2px 10px rgba(28,25,23,0.01)'
                }}
              >
                {/* Compressed header */}
                <div className="flex justify-between items-center py-5 px-6 shrink-0 h-24">
                  <div className="space-y-1">
                    <span 
                      className="text-[8.5px] font-mono font-extrabold uppercase tracking-wider block transition-colors duration-500"
                      style={{ color: isHovered ? project.accentColor : '#78716C' }}
                    >
                      {project.category}
                    </span>
                    <h3 className="text-lg font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div 
                    className="w-8 h-8 rounded-full border border-stone-200/60 bg-stone-50 flex items-center justify-center transition-transform duration-500"
                    style={{ transform: isHovered ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    <ArrowUpRight className="w-4 h-4 text-stone-500" />
                  </div>
                </div>

                {/* Expanded inner accordion (Visible on hover/tap) */}
                <div 
                  className="px-6 pb-6 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col text-left gap-3 h-[284px] justify-between"
                  style={{
                    opacity: isHovered ? 1.0 : 0.0,
                    transform: isHovered ? 'translateY(0px)' : 'translateY(15px)'
                  }}
                >
                  <div className="flex justify-between items-center text-[9px] font-mono text-stone-400 select-none pb-1 border-b border-stone-100">
                    <span className="font-semibold text-stone-500">{project.date}</span>
                    {project.institution && (
                      <span className="truncate max-w-[150px]">{project.institution}</span>
                    )}
                  </div>

                  <ul className="text-stone-500 font-sans text-[10.5px] leading-relaxed m-0 pr-2 space-y-1 list-disc list-inside select-text" onClick={(e) => e.stopPropagation()}>
                    {project.desc.slice(0, 2).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {/* Render compact mini visualization */}
                  <div className="h-[90px] w-full shrink-0 border border-luxury-beige/10 rounded-xl overflow-hidden shadow-3xs" onClick={(e) => e.stopPropagation()}>
                    {renderVisualShowcase(project.id, isHovered)}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-luxury-beige/35" onClick={(e) => e.stopPropagation()}>
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-[8.5px] font-bold text-luxury-charcoal bg-[#FBF9F4] border border-luxury-beige/50 px-2.5 py-1 rounded-full font-mono shadow-3xs">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-[8.5px] font-bold text-stone-400 bg-stone-50 border border-stone-200/40 px-2.5 py-1 rounded-full font-mono shadow-3xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center select-none pt-1">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[9px] font-mono font-extrabold uppercase text-luxury-gold tracking-widest leading-none flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.buttonText}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
