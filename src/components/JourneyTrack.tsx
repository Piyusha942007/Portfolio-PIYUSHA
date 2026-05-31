import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BookOpen, Sparkles, Rocket, Trophy, ChevronRight,
  Workflow, Compass, Milestone
} from 'lucide-react';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────
   SCENES & MILESTONES DATA CONFIGURATIONS
   ────────────────────────────────────────────────────────── */

interface SceneData {
  id: string;
  year: string;
  title: string;
  theme: string;
  desc: string;
  accentColor: string;
  accentGlow: string;
  skills: string[];
}

const scenesData: SceneData[] = [
  {
    id: 'foundations',
    year: '2023',
    title: 'Foundations of Logic',
    theme: 'Curiosity',
    desc: 'The beginning of thinking like an engineer. Falling in love with C and C++, sketching memory architectures, and mapping out data structures by hand. This was where logic became art.',
    accentColor: '#D4AF37', // Gold
    accentGlow: 'rgba(212, 175, 55, 0.22)',
    skills: ['C & C++', 'Data Structures', 'Algorithms']
  },
  {
    id: 'webdev',
    year: '2024',
    title: 'Discovering the Web',
    theme: 'Creative Energy',
    desc: 'Watching lines of HTML, CSS, and JavaScript transform into interactive experiences. The magic of rendering pixels in real time and realizing that code can touch people globally.',
    accentColor: '#8B5CF6', // Strategic Lavender
    accentGlow: 'rgba(139, 92, 246, 0.22)',
    skills: ['HTML & CSS', 'JavaScript', 'React Ecosystem']
  },
  {
    id: 'builder',
    year: '2025',
    title: 'The Builder Era',
    theme: 'Momentum & Growth',
    desc: 'Moving past tutorials to ship real systems. Experiencing the adrenaline of git commits, orchestrating deployment pipelines, and watching products come alive in the hands of real users.',
    accentColor: '#E5A8A6', // Rose Gold
    accentGlow: 'rgba(229, 168, 166, 0.22)',
    skills: ['Product Releases', 'Git Commits', 'CI/CD Pipelines']
  },
  {
    id: 'hackathons',
    year: '2025/26',
    title: 'Hackathons & Community',
    theme: 'Competition & Synergy',
    desc: 'Rapid prototyping under strict countdown limits. Leading dev communities like CodeCraft and collaborating with teams in the E-Cell arena to build under pressure.',
    accentColor: '#D4AF37', // Gold
    accentGlow: 'rgba(212, 175, 55, 0.22)',
    skills: ['Rapid Scaffolding', 'API Integration', 'Team Synergy']
  },
  {
    id: 'ai-leadership',
    year: '2026',
    title: 'Intelligent Systems',
    theme: 'Ambition & Scale',
    desc: 'Stepping into leadership roles and designing autonomous agent meshes. Structuring bi-directional context streams, orchestrating MCP nodes, and modeling startup ecosystems.',
    accentColor: '#8B5CF6', // Strategic Lavender
    accentGlow: 'rgba(139, 92, 246, 0.22)',
    skills: ['Agent Loops', 'MCP Server Nodes', 'CTO Leadership']
  },
  {
    id: 'future',
    year: 'FUTURE',
    title: 'The Unwritten Vision',
    theme: 'Hope & Possibility',
    desc: 'Incubating startup concepts, modeling modular microservice structures, and designing next-generation developer helpers. The roadmap is open, and the building never stops.',
    accentColor: '#E5A8A6', // Rose Gold
    accentGlow: 'rgba(229, 168, 166, 0.22)',
    skills: ['Startup Sandbox', 'Microservices', 'CTO Roadmap']
  }
];

export default function JourneyTrack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  // Scene-specific references for illustrations
  const islandRef = useRef<HTMLDivElement>(null);
  const sketchbookRef = useRef<HTMLDivElement>(null);
  const webCanvasRef = useRef<HTMLDivElement>(null);
  const launchGearRef = useRef<HTMLDivElement>(null);
  const arenaSpotlightRef = useRef<HTMLDivElement>(null);
  const agentMeshRef = useRef<HTMLDivElement>(null);
  const blueprintCityRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [svgPathLength, setSvgPathLength] = useState<number>(0);
  const [typedCode, setTypedCode] = useState<string>('');

  // Continuous C++ typing simulation for Scene 1
  useEffect(() => {
    const codeSnippet = `// Curiosity initialised\n#include <iostream>\n\nint main() {\n  std::cout << "Thinking like an engineer..." << std::endl;\n  return 0;\n}`;
    let i = 0;
    const interval = setInterval(() => {
      setTypedCode(codeSnippet.slice(0, i));
      i = (i + 1) % (codeSnippet.length + 10);
    }, 65);
    return () => clearInterval(interval);
  }, []);

  // Measure path length for dash offsetting
  useEffect(() => {
    if (svgPathRef.current) {
      setSvgPathLength(svgPathRef.current.getTotalLength());
    }
  }, []);

  // Desktop horizontal parallax scroll trigger assembly
  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const background = backgroundRef.current;
    const foreground = foregroundRef.current;
    if (!container || !track || !background || !foreground) return;

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    let scrollTriggerInstance: any = null;

    const setupGSAP = () => {
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }

      const totalScenes = scenesData.length;
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.journey-card'));
      const lastCard = cards[cards.length - 1];
      const finalTrackX = lastCard
        ? -(lastCard.offsetLeft + lastCard.offsetWidth / 2 - window.innerWidth / 2)
        : -425 * (window.innerWidth / 100);
      const pinnedScrollDistance = Math.max(
        window.innerHeight * 12,
        Math.abs(finalTrackX) * 2.6
      );
      const travelEndProgress = 0.92;
      const sceneSegmentDuration = travelEndProgress / (totalScenes - 1);
      
      // Master timeline pinning stage
      // The horizontal track is pinned until the final journey card reaches its resting point.
      // scrub: 0.8 (soft scrub adds a gorgeous fluid gliding delay/momentum)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${pinnedScrollDistance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8, 
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (totalScenes - 1),
            duration: { min: 0.5, max: 1.0 },
            ease: 'power2.out',
            delay: 0.05
          },
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(
              totalScenes - 1,
              Math.max(0, Math.round(p * (totalScenes - 1)))
            );
            setActiveIndex(idx);
          }
        }
      });

      // 1. Midground primary horizontal scroll translation.
      tl.to(track, {
        x: finalTrackX,
        ease: 'none',
        duration: travelEndProgress
      }, 0);

      // 2. Background parallax translation.
      tl.to(background, {
        x: '-120vw', 
        ease: 'none',
        duration: travelEndProgress
      }, 0);

      // 3. Foreground parallax translation.
      tl.to(foreground, {
        x: '-500vw', 
        ease: 'none',
        duration: travelEndProgress
      }, 0);

      // 4. Drawing SVG pathway spline dynamically.
      if (svgPathRef.current) {
        tl.fromTo(svgPathRef.current, {
          strokeDashoffset: svgPathLength || 3500
        }, {
          strokeDashoffset: 0,
          ease: 'none',
          duration: travelEndProgress
        }, 0);
      }

      // 5. Hero Island Zoom Out Transition at the very start of the track
      if (islandRef.current) {
        tl.to(islandRef.current, {
          scale: 0.45,
          opacity: 0,
          y: -80,
          duration: 0.15,
          ease: 'power1.out'
        }, 0);
      }

      // 6. Segmented Card Transitions: finish before unpinning so the next section starts cleanly.
      cards.forEach((card, idx) => {
        if (idx === 0) {
          gsap.set(card, { scale: 1, opacity: 1, y: 0, rotate: 0 });
          return;
        }

        // Unfocused cards start scaled down, faded, shifted down, rotated, and sharp
        gsap.set(card, { scale: 0.95, opacity: 0.5, y: 30, rotate: 2 });

        // Transition segment idx-1 -> idx
        const segmentStart = (idx - 1) * sceneSegmentDuration;

        // Leaving card: floats upward (y: -30), tilts slightly left (rotate: -2), shrinks, and fades
        tl.to(cards[idx - 1], {
          scale: 0.95,
          opacity: 0.5,
          y: -30,
          rotate: -2,
          duration: sceneSegmentDuration
        }, segmentStart);

        // Entering card: scales to 1, settles flat (y: 0, rotate: 0), and fades in
        tl.to(card, {
          scale: 1,
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: sceneSegmentDuration
        }, segmentStart);
      });

      // 7. Micro-visual specific timeline anchors matching the new segment divisions
      if (sketchbookRef.current) {
        tl.to(sketchbookRef.current, {
          rotateY: -20,
          duration: 0.12,
          ease: 'power2.out'
        }, 0);
      }

      if (launchGearRef.current) {
        const gears = launchGearRef.current.querySelectorAll('.gear-spin');
        tl.to(gears, {
          rotate: 180,
          duration: 0.15,
          ease: 'power1.out'
        }, 0.22); // Runs during Segment 2 (Card 3 entering)
      }

      if (arenaSpotlightRef.current) {
        const flare = arenaSpotlightRef.current.querySelector('.spotlight-flare');
        tl.fromTo(flare, {
          opacity: 0.1,
          scaleY: 0.8
        }, {
          opacity: 0.65,
          scaleY: 1.1,
          duration: 0.12,
          ease: 'back.out(1.5)'
        }, 0.39); // Runs during Segment 3 (Card 4 entering)
      }

      if (agentMeshRef.current) {
        const pulse = agentMeshRef.current.querySelector('.core-mesh-glow');
        tl.fromTo(pulse, {
          scale: 0.8,
          opacity: 0.3
        }, {
          scale: 1.2,
          opacity: 0.9,
          duration: 0.12,
          ease: 'sine.inOut'
        }, 0.56); // Runs during Segment 4 (Card 5 entering)
      }

      if (blueprintCityRef.current) {
        const path = blueprintCityRef.current.querySelector('.blueprint-skyline-path') as SVGPathElement;
        const lights = blueprintCityRef.current.querySelectorAll('.skyline-light-node');
        
        if (path) {
          const pathLen = path.getTotalLength();
          tl.fromTo(path, {
            strokeDashoffset: pathLen
          }, {
            strokeDashoffset: 0,
            duration: 0.15,
            ease: 'power2.out'
          }, 0.69); // Runs during Segment 5 (Card 6 entering)
        }

        tl.fromTo(lights, {
          opacity: 0,
          scale: 0
        }, {
          opacity: 1,
          scale: 1,
          stagger: 0.008,
          duration: 0.12,
          ease: 'back.out(2)'
        }, 0.72);
      }

      scrollTriggerInstance = tl.scrollTrigger;
      ScrollTrigger.refresh();
    };

    if (mediaQuery.matches) {
      const timer = setTimeout(() => {
        setupGSAP();
        if (svgPathRef.current) {
          setSvgPathLength(svgPathRef.current.getTotalLength());
        }
      }, 200);
      return () => clearTimeout(timer);
    }

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setupGSAP();
      } else {
        if (scrollTriggerInstance) {
          scrollTriggerInstance.kill();
          scrollTriggerInstance = null;
        }
        gsap.set([track, background, foreground], { xPercent: 0, x: 0 });
      }
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
    };
  }, [svgPathLength]);

  // Dispatch appropriate visual inside card illustration containers
  const renderSceneVisual = (id: string, active: boolean) => {
    switch (id) {
      case 'foundations':
        return (
          <div 
            ref={sketchbookRef}
            className="w-[320px] h-[210px] bg-luxury-cream border border-luxury-beige rounded-xl p-5 flex relative shadow-3xs hover:rotate-1 duration-300"
            style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
          >
            {/* Sketch tree on left page */}
            <div className="w-1/2 h-full border-r border-luxury-beige/50 pr-3.5 flex flex-col text-left justify-between select-none">
              <span className="text-[10px] font-cabinet font-extrabold text-luxury-gold uppercase tracking-wider block">Memory Layout</span>
              <div className="relative w-full h-14 flex items-center justify-center">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                  <circle cx="50" cy="8" r="5" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                  <line x1="47" y1="12" x2="33" y2="26" stroke="#D4AF37" strokeWidth="1.2" />
                  <line x1="53" y1="12" x2="67" y2="26" stroke="#D4AF37" strokeWidth="1.2" />
                  <circle cx="30" cy="30" r="5" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                  <circle cx="70" cy="30" r="5" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                </svg>
              </div>
              <span className="text-[9px] font-mono text-stone-400">Logic sketch v1.0</span>
            </div>
            {/* Terminal typed loops right page */}
            <div className="w-1/2 h-full pl-4.5 flex flex-col text-left justify-between">
              <div className="space-y-1 font-mono text-[9px] text-stone-600 leading-normal overflow-hidden h-36 select-none">
                <pre className="m-0 font-mono font-bold leading-relaxed">
                  {typedCode}
                  <span className="inline-block w-1 h-2.5 bg-luxury-gold ml-0.5 animate-pulse" />
                </pre>
              </div>
              <div className="flex items-center gap-1.5 border-t border-luxury-beige/35 pt-2">
                <BookOpen className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
                <span className="text-[9px] font-mono font-bold text-luxury-muted">C++ Notepad</span>
              </div>
            </div>
          </div>
        );
      case 'webdev':
        return (
          <div ref={webCanvasRef} className="w-[320px] h-[210px] border border-luxury-beige rounded-xl bg-white p-5 flex flex-col justify-between shadow-3xs relative overflow-hidden text-left">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#E1E0CC_1px,transparent_1px),linear-gradient(to_bottom,#E1E0CC_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.18] pointer-events-none" />
            <div className="flex justify-between items-center border-b border-luxury-beige/35 pb-2.5 z-10">
              <span className="text-[10px] font-mono text-luxury-muted uppercase font-bold tracking-wider">Canvas Web Frame</span>
              <div className="flex gap-1">
                <span className="text-[8px] font-mono bg-luxury-lavender/5 text-luxury-lavender px-2 py-0.5 rounded border border-luxury-lavender/10 font-bold">HTML</span>
                <span className="text-[8px] font-mono bg-luxury-gold/5 text-luxury-gold px-2 py-0.5 rounded border border-luxury-gold/10 font-bold">CSS</span>
                <span className="text-[8px] font-mono bg-luxury-rose/5 text-luxury-rose px-2 py-0.5 rounded border border-luxury-rose/10 font-bold">JS</span>
              </div>
            </div>
            <div className="my-auto space-y-3 z-10">
              <h3 className="text-base font-cabinet font-extrabold text-luxury-charcoal tracking-tight leading-none m-0">Website came alive</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF7F2] border border-luxury-beige/50 rounded-xl p-2.5 flex flex-col gap-1.5 shadow-2xs">
                  <div className="w-5 h-5 rounded bg-luxury-lavender/10 flex items-center justify-center text-luxury-lavender text-[8px] font-bold">R</div>
                  <div className="w-14 h-1.5 bg-stone-200 rounded" />
                </div>
                <div className="bg-[#FAF7F2] border border-luxury-beige/50 rounded-xl p-2.5 flex flex-col gap-1.5 shadow-2xs">
                  <div className="w-5 h-5 rounded bg-luxury-gold/10 flex items-center justify-center text-luxury-gold text-[8px] font-bold">U</div>
                  <div className="w-16 h-1.5 bg-stone-200 rounded" />
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-stone-400 border-t border-luxury-beige/25 pt-2.5 z-10">
              <span>Rendering complete</span>
              <span className="text-luxury-lavender font-bold">DOM tree active</span>
            </div>
          </div>
        );
      case 'builder':
        return (
          <div ref={launchGearRef} className="w-[320px] h-[210px] border border-luxury-beige rounded-xl bg-luxury-cream p-5 flex flex-col justify-between shadow-3xs relative overflow-hidden text-left">
            <div className="flex justify-between items-center border-b border-luxury-beige/35 pb-2.5 z-10">
              <span className="text-[10px] font-mono text-luxury-muted uppercase font-bold tracking-wider">Launch Gateway</span>
              <div className="flex items-center gap-1 text-[8.5px] font-mono text-emerald-600 font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> PIPELINE PRODUCTION
              </div>
            </div>
            <div className="my-auto space-y-2.5">
              <div className="space-y-1.5 select-none font-mono text-[8px] text-stone-500">
                <div className="flex items-center gap-2 bg-white/85 border border-luxury-beige/40 px-2.5 py-1 rounded shadow-3xs">
                  <span className="w-2 h-2 rounded-full bg-luxury-rose" />
                  <span>commit [prod]: database safe migration</span>
                </div>
              </div>
              <div className="flex items-center gap-3.5 bg-white border border-luxury-rose/15 p-2.5 rounded-xl shadow-2xs relative overflow-hidden">
                <div className="w-9 h-9 bg-luxury-rose/5 border border-luxury-rose/25 rounded flex items-center justify-center text-luxury-rose duration-700 hover:rotate-90">
                  <Compass className="w-5.5 h-5.5 text-luxury-rose gear-spin" />
                </div>
                <div>
                  <span className="text-[8px] font-mono text-luxury-muted block font-bold">Launch System Status</span>
                  <span className="text-[11px] font-extrabold text-luxury-charcoal font-cabinet tracking-wide">DEPLOYS VERIFIED SAFE</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-stone-400 border-t border-luxury-beige/25 pt-2.5 z-10">
              <span>commit streams unified v1.2</span>
              <span className="text-luxury-rose font-bold">Nexus Online</span>
            </div>
          </div>
        );
      case 'hackathons':
        return (
          <div ref={arenaSpotlightRef} className="w-[320px] h-[210px] border border-luxury-beige rounded-xl bg-white p-5 flex flex-col justify-between shadow-3xs relative overflow-hidden text-left">
            <div className="absolute top-0 inset-x-6 h-32 bg-radial from-luxury-gold/5 to-transparent blur-[15px] z-0 pointer-events-none spotlight-flare" />
            <div className="flex justify-between items-center border-b border-luxury-beige/35 pb-2.5 z-10">
              <span className="text-[10px] font-mono text-luxury-muted uppercase font-bold tracking-wider">Arena Spotlights</span>
              <div className="flex items-center gap-1.5 text-luxury-gold">
                <Trophy className="w-4 h-4 fill-luxury-gold animate-pulse" />
                <span className="text-[8px] font-mono font-extrabold uppercase bg-luxury-gold/5 px-2 py-0.5 rounded border border-luxury-gold/15">RANK 1 AWARD</span>
              </div>
            </div>
            <div className="my-auto space-y-3 z-10">
              <div className="flex justify-around items-center h-14 relative">
                <div className="w-10 h-10 rounded-full bg-luxury-gold/5 border border-luxury-gold/15 flex flex-col items-center justify-center shadow-3xs hover:scale-105 transition-transform">
                  <span className="text-[8px] font-extrabold text-luxury-gold font-mono leading-none">CodeCraft</span>
                </div>
                <div className="w-8 h-[1px] border-t border-dashed border-luxury-beige" />
                <a 
                  href="https://pccoer-ecell.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-luxury-charcoal text-white flex flex-col items-center justify-center shadow-3xs hover:scale-110 hover:border-luxury-gold border border-transparent transition-all pointer-events-auto cursor-pointer"
                >
                  <span className="text-[8px] font-extrabold font-mono leading-none">E-Cell</span>
                </a>
              </div>
              <div className="bg-[#FAF7F2] border border-luxury-beige/50 rounded-xl p-2.5 flex items-center justify-between shadow-2xs">
                <span className="text-[8px] font-mono text-luxury-muted uppercase font-bold">COMPETITION RANKING</span>
                <span className="text-[10.5px] font-extrabold text-luxury-charcoal font-cabinet">TOP 25 GLOBAL FINALIST</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-stone-400 border-t border-luxury-beige/25 pt-2.5 z-10">
              <span>Prototyping speed metrics</span>
              <span className="text-luxury-gold font-bold">Hackathon Arena</span>
            </div>
          </div>
        );
      case 'ai-leadership':
        return (
          <div ref={agentMeshRef} className="w-[320px] h-[210px] border border-luxury-beige rounded-xl bg-luxury-cream p-5 flex flex-col justify-between shadow-3xs relative overflow-hidden text-left">
            <div className="absolute top-[20%] right-[20%] w-[150px] h-[150px] rounded-full bg-luxury-lavender/5 blur-[20px] z-0 pointer-events-none core-mesh-glow" />
            <div className="flex justify-between items-center border-b border-luxury-beige/35 pb-2.5 z-10">
              <span className="text-[10px] font-mono text-luxury-muted uppercase font-bold tracking-wider">Agent Mesh pipeline</span>
              <div className="flex items-center gap-1.5 text-[8px] font-mono text-luxury-lavender font-extrabold bg-luxury-lavender/5 px-2 py-0.5 rounded border border-luxury-lavender/10">
                MODEL CONTEXT PROTOCOL
              </div>
            </div>
            <div className="my-auto space-y-3 z-10">
              <div className="bg-white border border-luxury-beige rounded-xl p-2.5 flex items-center justify-around shadow-2xs relative">
                <div className="w-8.5 h-8.5 rounded bg-luxury-lavender/5 border border-luxury-lavender/25 flex items-center justify-center"><Workflow className="w-4 h-4 text-luxury-lavender animate-pulse" /></div>
                <div className="w-6 h-[1px] bg-luxury-beige" />
                <div className="w-8.5 h-8.5 rounded bg-luxury-gold/5 border border-luxury-gold/25 flex items-center justify-center"><Milestone className="w-4 h-4 text-luxury-gold" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-luxury-beige p-2 rounded shadow-2xs">
                  <span className="text-[8px] font-mono text-luxury-muted block font-bold">Autonomous loop</span>
                  <span className="text-[10.5px] font-mono font-extrabold text-luxury-charcoal">&lt;85ms latency</span>
                </div>
                <div className="bg-white border border-luxury-beige p-2 rounded shadow-2xs">
                  <span className="text-[8px] font-mono text-luxury-muted block font-bold">API Tools</span>
                  <span className="text-[10.5px] font-mono font-extrabold text-luxury-charcoal">20+ MCP secure</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-stone-400 border-t border-luxury-beige/25 pt-2.5 z-10">
              <span>CTO systems registry mapped</span>
              <span className="text-luxury-lavender font-bold">Strategic Scale</span>
            </div>
          </div>
        );
      case 'future':
        return (
          <div ref={blueprintCityRef} className="w-[320px] h-[210px] border border-dashed border-luxury-beige rounded-xl bg-white p-5 flex flex-col justify-between shadow-3xs relative overflow-hidden text-left">
            <div className="flex justify-between items-center border-b border-luxury-beige/35 pb-2.5 z-10">
              <span className="text-[10px] font-mono text-luxury-muted uppercase font-bold tracking-wider">Incubator Blueprint</span>
              <div className="w-2 h-2 rounded-full bg-luxury-gold animate-pulse" />
            </div>
            <div className="my-auto relative z-10 flex items-end justify-center select-none h-24 overflow-hidden bg-luxury-charcoal/3 border border-luxury-beige/40 rounded-xl p-2">
              <svg className="w-full h-20 overflow-visible relative z-10" viewBox="0 0 100 50" preserveAspectRatio="none">
                <path 
                  className="blueprint-skyline-path"
                  d="M 0,50 L 10,38 L 10,15 L 22,15 L 22,50 M 22,50 L 30,30 L 30,5 L 42,5 L 42,50 M 42,50 L 50,40 L 50,18 L 62,18 L 62,50 M 62,50 L 70,25 L 70,2 L 85,2 L 85,50" 
                  fill="none" 
                  stroke="#D4AF37" 
                  strokeWidth="1.5" 
                  strokeDasharray="600"
                  strokeDashoffset="600"
                  style={{ strokeDashoffset: active ? 0 : 600 }}
                />
              </svg>
              <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="skyline-light-node absolute top-[28%] left-[13%] w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-3xs" />
                <div className="skyline-light-node absolute top-[12%] left-[34%] w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-3xs" />
                <div className="skyline-light-node absolute top-[30%] left-[54%] w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-3xs animate-ping" />
                <div className="skyline-light-node absolute bottom-[40%] left-[82%] w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-3xs" />
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-stone-400 border-t border-luxury-beige/25 pt-2.5 z-10">
              <span>CTO Founder roadmap drawn</span>
              <span className="text-luxury-gold font-bold">Visions 2027+</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      ref={containerRef} 
      id="journey"
      className="w-full lg:h-screen relative overflow-hidden bg-luxury-ivory text-luxury-charcoal"
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.25] mix-blend-overlay z-10" />

      {/* ──────────────────────────────────────────────────────────
         DESKTOP HORIZONTAL STORY VIEW (lg:block >= 1024px)
         ────────────────────────────────────────────────────────── */}
      <div className="hidden lg:block w-full h-screen relative select-none">
        
        {/* PARALLAX LAYER 1: Background Layer (Sunset Gradients & Glows) */}
        <div 
          ref={backgroundRef} 
          className="absolute inset-0 h-full w-[250vw] pointer-events-none flex flex-row z-0"
          style={{ willChange: 'transform' }}
        >
          <div className="w-[100vw] h-full bg-gradient-to-r from-luxury-ivory via-luxury-gold/3 to-luxury-ivory flex items-center justify-center relative">
            <div className="absolute top-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-luxury-gold/5 blur-[130px]" />
          </div>
          <div className="w-[100vw] h-full bg-gradient-to-r from-luxury-ivory via-luxury-lavender/3 to-luxury-ivory flex items-center justify-center relative">
            <div className="absolute top-[20%] left-[30%] w-[580px] h-[580px] rounded-full bg-luxury-lavender/4 blur-[140px]" />
          </div>
          <div className="w-[100vw] h-full bg-gradient-to-r from-luxury-ivory via-luxury-rose/3 to-luxury-ivory flex items-center justify-center relative">
            <div className="absolute bottom-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-luxury-rose/4 blur-[130px]" />
          </div>
        </div>

        {/* PARALLAX LAYER 2: Midground Layer (The Core Story Track of Large Milestone Cards) */}
        <div 
          ref={trackRef} 
          className="absolute inset-y-0 left-0 h-full w-[600vw] flex items-center gap-[10vw] pl-[12.5vw] pr-[12.5vw] py-[8vh] z-20"
          style={{ willChange: 'transform' }}
        >
          {/* Continuous SVG pathway spline waving through the cards */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible" 
            viewBox="0 0 6000 600" 
            preserveAspectRatio="none"
          >
            <path 
              ref={svgPathRef}
              d="M 300,450 C 700,250 900,650 1300,450 C 1700,250 1900,650 2300,450 C 2700,250 2900,650 3300,450 C 3700,250 3900,650 4300,450 C 4700,250 4900,650 5300,450 C 5700,250 5800,300 5900,450"
              fill="none" 
              stroke="url(#journey-path-glow-redirect)" 
              strokeWidth="5" 
              strokeLinecap="round"
              strokeDasharray={svgPathLength || 3500}
              strokeDashoffset={svgPathLength || 3500}
            />
            <defs>
              <linearGradient id="journey-path-glow-redirect" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="20%" stopColor="#8B5CF6" />
                <stop offset="40%" stopColor="#E5A8A6" />
                <stop offset="60%" stopColor="#D4AF37" />
                <stop offset="80%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#E5A8A6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Smooth Zoom Out transition floating Hero Island at starting edge */}
          <div 
            ref={islandRef}
            className="absolute left-[3%] top-[10%] w-[330px] h-[330px] rounded-full bg-radial from-luxury-gold/5 to-transparent pointer-events-none z-0 border border-dashed border-luxury-beige/25 flex flex-col items-center justify-center opacity-70"
          >
            <span className="text-[7.5px] font-mono tracking-widest text-luxury-gold uppercase opacity-50">HERO_OUTPOST</span>
          </div>

          {/* Render 6 giant, highly personal milestone cards stacked horizontally */}
          {scenesData.map((scene, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={scene.id}
                className="journey-card w-[82vw] h-[76vh] shrink-0 bg-white/95 border border-white/50 rounded-[42px] flex flex-col md:flex-row gap-10 lg:gap-16 p-10 lg:p-14 relative overflow-hidden"
                style={{
                  boxShadow: `0 40px 80px -15px rgba(28, 25, 23, 0.05), 0 0 60px -10px ${scene.accentGlow}`,
                  willChange: 'transform, opacity, filter'
                }}
              >
                {/* Watermarked massive gold outline year behind layout */}
                <span className="text-[180px] lg:text-[240px] font-cabinet font-extrabold text-luxury-gold/[0.04] tracking-tight block leading-none select-none absolute -bottom-10 -left-10 z-0 pointer-events-none">
                  {scene.year}
                </span>

                {/* Visual border tag */}
                <div 
                  className="absolute top-0 left-0 right-0 h-[6px] transition-colors duration-500 z-10"
                  style={{ backgroundColor: scene.accentColor }}
                />

                {/* Left 54% Pane: Large Spacious Editorial details */}
                <div className="w-full md:w-[54%] flex flex-col justify-between text-left h-full pr-4 z-10">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-4.5 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 shadow-2xs tracking-wider uppercase">
                        Chapter 0{i + 1}
                      </span>
                      <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest">
                        // {scene.theme}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-lg font-mono font-extrabold text-luxury-gold tracking-widest uppercase block mb-1">
                        {scene.year}
                      </span>
                      <h2 className="text-4xl lg:text-[44px] font-extrabold font-cabinet text-luxury-charcoal tracking-tight leading-tight m-0 select-none bg-gradient-to-r from-luxury-charcoal via-luxury-muted to-luxury-charcoal bg-clip-text text-transparent">
                        {scene.title}
                      </h2>
                    </div>

                    <div className="w-24 h-[2px] bg-gradient-to-r from-luxury-gold/50 to-transparent rounded-full my-1" />

                    <p className="text-base lg:text-lg text-luxury-muted leading-relaxed font-sans m-0 pr-4 max-w-xl font-light">
                      {scene.desc}
                    </p>
                  </div>

                  {/* Skills tags and magnetic details link */}
                  <div className="space-y-5 border-t border-luxury-beige/35 pt-6 flex flex-col gap-3 w-full mt-4">
                    <div className="flex flex-wrap gap-2.5">
                      {scene.skills.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-semibold text-luxury-charcoal bg-[#FBF9F4] border border-luxury-beige/50 px-4.5 py-2 rounded-full font-mono shadow-2xs hover:border-luxury-gold/30 hover:bg-white transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-start pt-1.5">
                      <Magnetic range={35} strength={0.25}>
                        <a
                          href="#connect"
                          className="group inline-flex items-center gap-2 rounded-full bg-luxury-charcoal hover:bg-luxury-gold text-white font-extrabold text-[11px] uppercase tracking-widest py-3.5 pl-7 pr-3.5 shadow-sm transition-all duration-300 hover:gap-3"
                        >
                          Details & Notes
                          <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-white transition-transform group-hover:scale-105">
                            <ChevronRight className="h-4 w-4 text-luxury-charcoal" />
                          </span>
                        </a>
                      </Magnetic>
                    </div>
                  </div>
                </div>

                {/* Right 46% Pane: Custom Illustration Visual in a soft, floating museum-grade frame */}
                <div className="w-full md:w-[46%] h-[260px] md:h-full relative rounded-[28px] overflow-hidden bg-gradient-to-br from-luxury-cream to-luxury-sand/65 border border-luxury-beige/35 flex items-center justify-center p-8 shadow-inner z-10">
                  <div 
                    className="absolute w-44 h-44 rounded-full blur-[30px] opacity-[0.15] z-0 pointer-events-none animate-pulse"
                    style={{ backgroundColor: scene.accentColor }}
                  />
                  <div className="w-full max-w-xs transition-transform hover:scale-[1.02] hover:-rotate-0.5 duration-500 z-10 flex items-center justify-center">
                    {renderSceneVisual(scene.id, isActive)}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* PARALLAX LAYER 3: Foreground Layer (Fast sparks sweeping overlays) */}
        <div 
          ref={foregroundRef} 
          className="absolute inset-0 h-full w-[350vw] pointer-events-none z-30"
          style={{ willChange: 'transform' }}
        >
          <div className="absolute top-[30%] left-[15%] w-2 h-2 rounded-full bg-luxury-gold/25 shadow-3xs" />
          <div className="absolute bottom-[25%] left-[28%] w-1.5 h-1.5 rounded-full bg-luxury-rose/25 shadow-3xs" />
          <div className="absolute top-[20%] left-[45%] w-2.5 h-2.5 rounded-full bg-luxury-lavender/20 shadow-3xs" />
          <div className="absolute bottom-[35%] left-[62%] w-2 h-2 rounded-full bg-luxury-gold/25 shadow-3xs" />
          <div className="absolute top-[40%] left-[78%] w-1.5 h-1.5 rounded-full bg-luxury-rose/25 shadow-3xs" />
          <div className="absolute bottom-[20%] left-[92%] w-2 h-2 rounded-full bg-luxury-lavender/20 shadow-3xs" />
        </div>

        {/* Bottom controls counter widget */}
        <div className="absolute bottom-8 left-0 right-0 z-40 flex justify-center">
          <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-luxury-beige/65 shadow-sm select-none">
            <span className="text-[10px] font-cabinet font-extrabold text-luxury-charcoal tracking-wider">
              SCENE 0{activeIndex + 1}
            </span>
            <span className="text-[9px] text-luxury-muted font-mono font-bold">of 6</span>
            <div className="flex items-center gap-2.5 ml-2 select-none">
              {scenesData.map((scene, i) => (
                <div
                  key={scene.id}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{
                    width: i === activeIndex ? '24px' : '7px',
                    backgroundColor: i === activeIndex ? scene.accentColor : 'rgba(28,25,23,0.1)'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ──────────────────────────────────────────────────────────
         MOBILE/TABLET VERTICAL SCENE FLOW (<1024px)
         ────────────────────────────────────────────────────────── */}
      <div className="lg:hidden w-full px-6 sm:px-8 py-16 relative z-10 flex flex-col gap-14 max-w-md mx-auto">
        
        {/* Mobile Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-2.5 py-1 rounded-md bg-luxury-gold/5 border border-luxury-gold/15 shadow-3xs">
              02
            </span>
            <span className="text-[9px] uppercase tracking-widest font-extrabold text-luxury-muted">
              JOURNEY PATHWAY
            </span>
          </div>

          <h2 className="text-3xl font-extrabold font-cabinet tracking-tight leading-tight m-0 text-gradient-editorial font-bold">
            Travelling Through Time.
          </h2>

          <p className="text-xs text-luxury-muted leading-relaxed font-sans m-0">
            A chronological physical narrative tracking the evolution of building systems, coding logic, and product environments.
          </p>
        </div>

        {/* Vertical List of Mobile Scenes with Inline Single Hero Visuals */}
        {scenesData.map((scene, idx) => (
          <div
            key={scene.id}
            className="w-full bg-white border border-luxury-beige rounded-2xl p-6 sm:p-7 text-left flex flex-col gap-6 shadow-sm relative overflow-hidden"
          >
            {/* Visual indicator tag top */}
            <div 
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: scene.accentColor }}
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono font-extrabold text-xs text-luxury-gold px-2 py-0.5 rounded bg-luxury-gold/5 border border-luxury-gold/15">
                  {scene.year}
                </span>
                <span className="text-[8px] font-mono font-extrabold text-stone-400 uppercase tracking-wider">
                  SCENE 0{idx + 1}
                </span>
              </div>

              <h3 className="text-xl font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0 font-bold">
                {scene.title}
              </h3>

              <p className="text-[11px] text-luxury-muted leading-relaxed font-sans m-0">
                {scene.desc}
              </p>
            </div>

            {/* Custom static preview block showing mobile visual representation */}
            <div className="w-full relative shadow-3xs rounded-xl border border-luxury-beige/35 bg-luxury-charcoal/5 p-4 flex items-center justify-center overflow-hidden">
              <span className="text-[7px] font-mono text-luxury-muted absolute top-2 right-3">visual telemetry</span>
              
              {scene.id === 'foundations' && (
                <div className="text-left font-mono text-[8px] bg-stone-900 text-stone-300 p-3.5 rounded-lg w-full max-w-[240px] shadow-3xs flex flex-col gap-1.5 font-bold font-mono">
                  <span className="text-stone-400 font-mono">#include &lt;iostream&gt;</span>
                  <span className="text-emerald-500 font-mono">int main() &#123;</span>
                  <span className="text-stone-400 pl-3 font-mono">std::cout &lt;&lt; "Learning C++";</span>
                  <span className="text-white pl-3 font-mono">return 0;</span>
                  <span className="font-mono">&#125;</span>
                </div>
              )}

              {scene.id === 'webdev' && (
                <div className="border border-luxury-beige bg-white rounded-lg p-3.5 w-full max-w-[240px] shadow-3xs text-left space-y-2 select-none">
                  <div className="w-12 h-1 bg-luxury-lavender/30 rounded" />
                  <div className="flex gap-1.5">
                    <span className="text-[7px] font-mono bg-stone-100 px-1 py-0.5 rounded text-stone-400">HTML</span>
                    <span className="text-[7px] font-mono bg-stone-100 px-1 py-0.5 rounded text-stone-400">CSS</span>
                    <span className="text-[7px] font-mono bg-stone-100 px-1 py-0.5 rounded text-stone-400">JS</span>
                  </div>
                </div>
              )}

              {scene.id === 'builder' && (
                <div className="flex items-center gap-3 bg-white border border-luxury-rose/25 rounded-lg p-3.5 w-full max-w-[240px] shadow-3xs text-left">
                  <Rocket className="w-5 h-5 text-luxury-rose animate-bounce" />
                  <div>
                    <span className="text-[6.5px] font-mono text-luxury-muted block font-bold">PRODUCT DEPLOY</span>
                    <span className="text-[10px] font-cabinet font-extrabold text-luxury-charcoal">NEXUSAURA ONLINE</span>
                  </div>
                </div>
              )}

              {scene.id === 'hackathons' && (
                <div className="flex items-center gap-3 bg-white border border-luxury-beige rounded-lg p-3.5 w-full max-w-[240px] shadow-3xs text-left">
                  <Trophy className="w-5 h-5 text-luxury-gold fill-luxury-gold/5 animate-pulse" />
                  <div>
                    <span className="text-[6.5px] font-mono text-luxury-muted block font-bold">COMPETITION WIN</span>
                    <span className="text-[10px] font-cabinet font-extrabold text-luxury-charcoal font-bold">TOP 25 GLOBAL FINALIST</span>
                  </div>
                </div>
              )}

              {scene.id === 'ai-leadership' && (
                <div className="bg-white border border-luxury-beige rounded-lg p-3.5 w-full max-w-[240px] shadow-3xs text-left space-y-2 select-none">
                  <span className="text-[6.5px] font-mono text-luxury-lavender border border-luxury-lavender/20 bg-luxury-lavender/5 px-2 py-0.5 rounded-full font-bold">MCP INTEGRATION ACTIVE</span>
                  <div className="flex gap-2">
                    <span className="text-[8px] font-mono bg-stone-100 p-1 rounded-md text-stone-500 font-bold">20+ MCP Tools</span>
                    <span className="text-[8px] font-mono bg-stone-100 p-1 rounded-md text-stone-500 font-bold">AI Agent Loop</span>
                  </div>
                </div>
              )}

              {scene.id === 'future' && (
                <div className="border border-dashed border-luxury-beige bg-white rounded-lg p-3.5 w-full max-w-[240px] shadow-3xs text-left space-y-1.5 select-none">
                  <div className="flex items-center gap-1 text-[8px] font-mono font-bold text-luxury-gold">
                    <Sparkles className="w-3 h-3 text-luxury-gold" /> STARTUP ROADMAP
                  </div>
                  <div className="w-16 h-1 bg-stone-100 rounded" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
