import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Sparkles, Database, Cpu, Globe, Terminal, Link2, HelpCircle,
  Code, Crown, Rocket, Workflow, Filter
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────
   TECHNOLOGY SKILL ITEM DATA DEFINITIONS & BRAND CONFIGS
   ────────────────────────────────────────────────────────── */

interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'ai' | 'product';
  color: string; // Official brand color
  glow: string;  // Soft shadow glow color matching brand
  logo?: string; // Simple Icons slug (optional, defaults to Lucide icon)
}

// Balanced distribution (4, 6, 8, 10 skills per ring) to guarantee mathematically equal spacing
const ring1Skills: SkillItem[] = [
  { name: 'React', category: 'frontend', color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.25)', logo: 'react' },
  { name: 'Next.js', category: 'frontend', color: '#000000', glow: 'rgba(0, 0, 0, 0.2)', logo: 'nextdotjs' },
  { name: 'TypeScript', category: 'frontend', color: '#3178C6', glow: 'rgba(49, 120, 198, 0.25)', logo: 'typescript' },
  { name: 'JavaScript', category: 'frontend', color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.25)', logo: 'javascript' }
];

const ring2Skills: SkillItem[] = [
  { name: 'Node.js', category: 'backend', color: '#339933', glow: 'rgba(51, 153, 51, 0.25)', logo: 'nodedotjs' },
  { name: 'Express', category: 'backend', color: '#000000', glow: 'rgba(0, 0, 0, 0.2)', logo: 'express' },
  { name: 'Tailwind CSS', category: 'frontend', color: '#06B6D4', glow: 'rgba(6, 182, 212, 0.25)', logo: 'tailwindcss' },
  { name: 'HTML', category: 'frontend', color: '#E34F26', glow: 'rgba(227, 79, 38, 0.25)', logo: 'html5' },
  { name: 'CSS', category: 'frontend', color: '#1572B6', glow: 'rgba(21, 114, 182, 0.25)', logo: 'css3' },
  { name: 'PostgreSQL', category: 'backend', color: '#4169E1', glow: 'rgba(65, 105, 225, 0.25)', logo: 'postgresql' }
];

const ring3Skills: SkillItem[] = [
  { name: 'MongoDB', category: 'backend', color: '#47A248', glow: 'rgba(71, 162, 72, 0.25)', logo: 'mongodb' },
  { name: 'REST APIs', category: 'backend', color: '#00B4D8', glow: 'rgba(0, 180, 216, 0.25)' },
  { name: 'JWT', category: 'backend', color: '#FB015B', glow: 'rgba(251, 1, 91, 0.25)', logo: 'jsonwebtokens' },
  { name: 'Database Design', category: 'backend', color: '#9B5DE5', glow: 'rgba(155, 93, 229, 0.25)' },
  { name: 'LLMs', category: 'ai', color: '#00A67E', glow: 'rgba(0, 166, 126, 0.25)', logo: 'openai' },
  { name: 'RAG', category: 'ai', color: '#E76F51', glow: 'rgba(231, 111, 81, 0.25)' },
  { name: 'AI Agents', category: 'ai', color: '#FFD21E', glow: 'rgba(255, 210, 30, 0.25)', logo: 'huggingface' },
  { name: 'LangChain', category: 'ai', color: '#10B981', glow: 'rgba(16, 185, 129, 0.25)' }
];

const ring4Skills: SkillItem[] = [
  { name: 'MCP', category: 'ai', color: '#6366F1', glow: 'rgba(99, 102, 241, 0.25)' },
  { name: 'Prompt Engineering', category: 'ai', color: '#D4AF37', glow: 'rgba(212, 175, 55, 0.25)' },
  { name: 'Context Engineering', category: 'ai', color: '#4F46E5', glow: 'rgba(79, 70, 229, 0.25)' },
  { name: 'GSAP', category: 'product', color: '#88CE02', glow: 'rgba(136, 206, 2, 0.25)', logo: 'greensock' },
  { name: 'Hackathons', category: 'product', color: '#003E54', glow: 'rgba(0, 62, 84, 0.25)', logo: 'devpost' },
  { name: 'Freelancing', category: 'product', color: '#14A800', glow: 'rgba(20, 168, 0, 0.25)', logo: 'upwork' },
  { name: 'CodeCraft', category: 'product', color: '#4B5563', glow: 'rgba(75, 85, 99, 0.25)' },
  { name: 'E-Cell', category: 'product', color: '#FF5722', glow: 'rgba(255, 87, 34, 0.25)' },
  { name: 'CTO', category: 'product', color: '#D4AF37', glow: 'rgba(212, 175, 55, 0.25)' },
  { name: 'Startup Building', category: 'product', color: '#EF4444', glow: 'rgba(239, 68, 68, 0.25)' }
];

// Resolves brand assets dynamically using Simple Icons CDN or local high-fidelity SVGs as fail-safe fallback
function TechIcon({ skill, size }: { skill: SkillItem; size: number }) {
  const iconSizeClass = "w-full h-full object-contain";

  // Official high-fidelity inline SVGs for critical brand assets with bulletproof styling
  if (skill.name === 'CSS') {
    return (
      <svg 
        viewBox="0 0 24 24" 
        style={{ width: `${size}px`, height: `${size}px`, fill: skill.color }}
        role="img"
      >
        <path d="M1.5 0h21l-1.91 21.633L12 24l-8.59-2.367L1.5 0zm17.14 3.428H5.36l.33 3.693h12.58l-.33 3.693H6.02l.33 3.693h9.61l-.44 4.887-3.52.977-3.52-.977-.22-2.454H5.58l.44 4.965 5.98 1.666 5.98-1.666.99-11.137H5.91l-.33-3.693h13.23l.33-3.693z" />
      </svg>
    );
  }

  if (skill.name === 'LLMs') {
    return (
      <svg 
        viewBox="0 0 24 24" 
        style={{ width: `${size}px`, height: `${size}px`, fill: skill.color }}
        role="img"
      >
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
      </svg>
    );
  }

  if (skill.logo) {
    return (
      <img 
        src={`https://cdn.simpleicons.org/${skill.logo}`} 
        alt={skill.name} 
        style={{ width: `${size}px`, height: `${size}px` }}
        className={iconSizeClass}
        loading="lazy"
      />
    );
  }
  
  // Custom styled Lucide icons for conceptual terms
  switch (skill.name) {
    case 'REST APIs':
      return <Globe style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'Database Design':
      return <Database style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'RAG':
      return <Cpu style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'MCP':
      return <Workflow style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'LangChain':
      return <Link2 style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'Prompt Engineering':
      return <Terminal style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'Context Engineering':
      return <Filter style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'CodeCraft':
      return <Code style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'E-Cell':
      return <Sparkles style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'CTO':
      return <Crown style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    case 'Startup Building':
      return <Rocket style={{ width: `${size}px`, height: `${size}px`, color: skill.color }} strokeWidth={2.2} />;
    default:
      return <HelpCircle style={{ width: `${size}px`, height: `${size}px` }} className="text-stone-400" />;
  }
}

/* ──────────────────────────────────────────────────────────
   SEMI-CIRCLE ORBIT COMPONENT (TRIGONOMETRY LAYOUT)
   ────────────────────────────────────────────────────────── */

interface SemiCircleOrbitProps {
  radius: number;
  centerX: number;
  centerY: number;
  skills: SkillItem[];
  iconSize: number;
  badgeSize: number;
  activeTech: SkillItem | null;
  setActiveTech: (skill: SkillItem | null) => void;
}

function SemiCircleOrbit({ radius, centerX, centerY, skills, iconSize, badgeSize, activeTech, setActiveTech }: SemiCircleOrbitProps) {
  const count = skills.length;

  return (
    <>
      {/* Orbit outline boundary */}
      <div 
        className="absolute border border-stone-300/15 rounded-full pointer-events-none"
        style={{
          width: `${radius * 2}px`,
          height: `${radius * 2}px`,
          left: `${centerX}px`,
          top: `${centerY}px`,
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
        }}
      />

      {/* Orbit icons placed mathematically along 0 to 180 degrees */}
      {skills.map((skill, index) => {
        // Safe angle division for a single item or multiple items
        const angle = count > 1 ? (index / (count - 1)) * 180 : 90;
        const x = radius * Math.cos((angle * Math.PI) / 180);
        const y = radius * Math.sin((angle * Math.PI) / 180);

        // Tooltip above/below calculation
        const tooltipAbove = angle > 90;
        const isHovered = activeTech?.name === skill.name;

        return (
          <div
            key={skill.name}
            className="absolute flex flex-col items-center group pointer-events-auto"
            style={{
              left: `${centerX + x - badgeSize / 2}px`,
              top: `${centerY - y - badgeSize / 2}px`,
              zIndex: isHovered ? 15 : 5,
            }}
          >
            {/* Circular container badge - enlarged padding and footprint */}
            <div
              className="bg-white border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 select-none shadow-xs hover:shadow-lg"
              style={{
                width: `${badgeSize}px`,
                height: `${badgeSize}px`,
                borderColor: isHovered ? skill.color : 'rgba(28,25,23,0.06)',
                boxShadow: isHovered 
                  ? `0 12px 28px -4px ${skill.glow}, 0 0 18px ${skill.glow}` 
                  : '0 2px 10px rgba(28,25,23,0.03)',
                transform: isHovered ? 'scale(1.18)' : 'scale(1)',
                padding: badgeSize < 50 ? '7px' : '10px' // Proportional padding
              }}
              onMouseEnter={() => setActiveTech(skill)}
              onMouseLeave={() => setActiveTech(null)}
            >
              <TechIcon skill={skill} size={iconSize} />
            </div>

            {/* Floating Gold/Charcoal Tooltip */}
            <div
              className={`absolute ${
                tooltipAbove ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]"
              } hidden group-hover:flex flex-col items-center z-50 pointer-events-none w-28`}
            >
              <div 
                className="bg-luxury-charcoal text-luxury-cream text-[9px] font-mono font-extrabold uppercase px-2.5 py-1.5 rounded-lg shadow-md text-center w-full"
                style={{ border: `1px solid ${skill.color}35` }}
              >
                {skill.name}
              </div>
              <div 
                className="w-2 h-2 bg-luxury-charcoal border-r border-b rotate-45 -mt-1 shadow-sm"
                style={{ borderColor: `${skill.color}25` }}
              />
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ──────────────────────────────────────────────────────────
   MAIN RUIXENUI MULTI ORBIT SEMI CIRCLE COMPONENT
   ────────────────────────────────────────────────────────── */

export default function SkillsOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTech, setActiveTech] = useState<SkillItem | null>(null);
  
  // Responsive size state
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateSize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Cinematic fade-up ScrollTrigger animation from timeline
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo("#skills-orbit .fade-up-element",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "power2.out",
            scrollTrigger: {
              trigger: "#skills-orbit",
              start: "top 55%",
              toggleActions: "play none none reverse",
            }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Responsive dimensioning matching size bounds
  const baseWidth = Math.min(size.width * 0.9, size.height * 0.95, 880);
  const centerX = baseWidth / 2;
  const centerY = baseWidth * 0.52; // Visual horizon line

  // Proportionally enlarged sizing system for maximum brand visibility
  const iconSize =
    size.width < 400
      ? 22  // Small Mobiles
      : size.width < 480
      ? 26  // Large Mobiles
      : size.width < 768
      ? 32  // Tablets
      : 42; // Desktop (up to 42px icons for ultra-premium look)

  // Fully matched outer circular badges
  const badgeSize =
    size.width < 400
      ? iconSize + 14  // 36px badge
      : size.width < 480
      ? iconSize + 16  // 42px badge
      : size.width < 768
      ? iconSize + 18  // 50px badge
      : iconSize + 22; // 64px badge on desktop

  // 4 Concentric Radii safely spaced to guarantee 100% clean gaps
  const radius1 = baseWidth * 0.17; 
  const radius2 = baseWidth * 0.29; 
  const radius3 = baseWidth * 0.41; 
  const radius4 = baseWidth * 0.53;

  return (
    <section 
      ref={containerRef}
      id="skills-orbit"
      className="w-full min-h-screen flex flex-col items-center justify-between bg-gradient-to-b from-[#F8F4EA] to-[#F5EFE2] text-luxury-charcoal relative py-12 px-6 overflow-hidden select-none"
      style={{ maxHeight: '100vh' }}
    >
      {/* Mesh gradients for atmospheric overlays */}
      <div className="absolute top-[20%] left-[10%] w-[450px] h-[450px] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-[#8B5CF6]/3 blur-[120px] pointer-events-none z-0" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay z-10" />

      {/* Clean elegant editorial header */}
      <div className="text-center space-y-3.5 mb-2 relative z-30 fade-up-element">
        <div className="inline-flex items-center gap-2">
          <span className="font-cabinet font-extrabold text-[10px] text-luxury-gold px-2.5 py-0.5 rounded bg-luxury-gold/5 border border-luxury-gold/15 shadow-3xs tracking-wider uppercase">
            03
          </span>
          <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-luxury-muted">
            Skills Blueprint
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 select-none bg-gradient-to-r from-luxury-charcoal via-luxury-muted to-luxury-charcoal bg-clip-text text-transparent">
          What I Build
        </h2>

        <p className="text-xs sm:text-sm text-stone-500 font-sans max-w-lg mx-auto leading-relaxed m-0 font-light">
          Building full-stack products, AI systems, and startup solutions.
        </p>
      </div>

      {/* Main Orbit Area containing 4 nested rings */}
      <div 
        className="relative flex items-center justify-center z-20 fade-up-element"
        style={{ width: `${baseWidth}px`, height: `${centerY + 45}px`, marginTop: '-20px' }}
      >
        {/* Semi-circle glow background */}
        <div className="absolute inset-0 flex justify-center pointer-events-none z-0">
          <div
            className="
              w-[1000px] h-[1000px] rounded-full 
              bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.04),transparent_70%)]
              blur-3xl 
              -mt-40 
              pointer-events-none
            "
          />
        </div>

        {/* 4 static concentric orbits distributed mathematically with balanced counts */}
        <SemiCircleOrbit radius={radius1} centerX={centerX} centerY={centerY} skills={ring1Skills} iconSize={iconSize} badgeSize={badgeSize} activeTech={activeTech} setActiveTech={setActiveTech} />
        <SemiCircleOrbit radius={radius2} centerX={centerX} centerY={centerY} skills={ring2Skills} iconSize={iconSize} badgeSize={badgeSize} activeTech={activeTech} setActiveTech={setActiveTech} />
        <SemiCircleOrbit radius={radius3} centerX={centerX} centerY={centerY} skills={ring3Skills} iconSize={iconSize} badgeSize={badgeSize} activeTech={activeTech} setActiveTech={setActiveTech} />
        <SemiCircleOrbit radius={radius4} centerX={centerX} centerY={centerY} skills={ring4Skills} iconSize={iconSize} badgeSize={badgeSize} activeTech={activeTech} setActiveTech={setActiveTech} />

        {/* Minimal Central Core Badge */}
        <div 
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white border border-luxury-beige shadow-sm flex flex-col items-center justify-center text-center p-4 absolute z-40 transition-transform duration-500 hover:scale-[1.03]"
          style={{
            left: `${centerX}px`,
            top: `${centerY}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-radial from-luxury-gold/5 to-transparent blur-md pointer-events-none" />
          <span className="text-xs sm:text-sm font-cabinet font-extrabold tracking-widest text-luxury-charcoal uppercase block mb-1">
            PIYUSHA
          </span>
          <span className="text-[7.5px] font-mono font-extrabold text-luxury-gold uppercase tracking-wider leading-relaxed">
            Builder<br/>
            Full Stack Developer<br/>
            AI Enthusiast
          </span>
        </div>
      </div>

      {/* Dynamic details footer showing active brand active logs */}
      <div className="h-10 mt-2 relative z-30 select-none text-center fade-up-element">
        {activeTech ? (
          <div className="flex items-center gap-2.5 justify-center text-[10px] font-mono bg-white border border-luxury-beige/40 px-5 py-2.5 rounded-full shadow-2xs animate-fade-in" style={{ borderColor: `${activeTech.color}40` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-ping animate-pulse" style={{ backgroundColor: activeTech.color }} />
            <span className="font-extrabold uppercase" style={{ color: activeTech.color }}>{activeTech.category}</span>
            <span className="opacity-45 text-stone-300">•</span>
            <span className="text-luxury-charcoal font-extrabold tracking-wide">{activeTech.name} Active Node</span>
          </div>
        ) : (
          <span className="text-[9px] font-mono font-bold text-stone-400 block tracking-widest uppercase opacity-75">
            Hover Skills to Inspect Telemetry Details
          </span>
        )}
      </div>

    </section>
  );
}
