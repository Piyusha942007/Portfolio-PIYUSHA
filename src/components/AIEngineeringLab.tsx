import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Cpu, Database, Network, Workflow, Terminal, Layers,
  Server, Shield, Zap, Bot, ArrowRight, Code
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────
   TYPES & CONSTELLATION DATA
   ────────────────────────────────────────────────────────── */

interface NodeDetail {
  title: string;
  metric: string;
  desc: string;
}

interface LabNode {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: 'gold' | 'rose' | 'lavender';
  glowColor: string;
  strokeColor: string;
  // Responsive desktop percentage coordinates (viewBox 0 0 100 100)
  x: number;
  y: number;
  capabilities: string[];
  systemDetails: NodeDetail[];
  brief: string;
}

const labNodes: LabNode[] = [
  {
    id: 1,
    title: 'AI Systems & Agents',
    subtitle: 'Neural Reasoning & Autonomy',
    icon: Bot,
    accent: 'lavender',
    glowColor: 'rgba(139, 92, 246, 0.25)',
    strokeColor: '#8B5CF6',
    x: 20,
    y: 20,
    capabilities: ['Reasoning Loops', 'Multi-Agent Frameworks', 'Custom Tools / Skills', 'Tool Integration'],
    brief: 'Deploying autonomous reasoning loops and agent networks modeled to act as strategic teammates.',
    systemDetails: [
      { title: 'Inference Latency', metric: '<85ms', desc: 'optimized prompt routing schemas' },
      { title: 'Decision Accuracy', metric: '94.2%', desc: 'advanced feedback-loop guardrails' }
    ]
  },
  {
    id: 2,
    title: 'RAG & Vector Engines',
    subtitle: 'Knowledge Graph Synthesis',
    icon: Database,
    accent: 'gold',
    glowColor: 'rgba(212, 175, 55, 0.25)',
    strokeColor: '#D4AF37',
    x: 80,
    y: 20,
    capabilities: ['Semantic Indexes', 'Hybrid Search Routing', 'Embedding Pipelines', 'Context Aggregation'],
    brief: 'Retrieving structured enterprise wisdom through semantic index vectors and multi-stage re-rank pipelines.',
    systemDetails: [
      { title: 'Index Scaling', metric: '5M+ items', desc: 'sub-linear query complexity' },
      { title: 'Context Precision', metric: '98.6%', desc: 'hybrid search reranking algorithms' }
    ]
  },
  {
    id: 3,
    title: 'MCP Server Ecosystem',
    subtitle: 'Host-Server Communications',
    icon: Network,
    accent: 'rose',
    glowColor: 'rgba(229, 168, 166, 0.25)',
    strokeColor: '#E5A8A6',
    x: 15,
    y: 65,
    capabilities: ['Secure Local Context', 'Unified Model APIs', 'Resource Registries', 'Bi-directional Streams'],
    brief: 'Bridging LLMs securely to desktop contexts, external APIs, and local resources via standardized systems.',
    systemDetails: [
      { title: 'API Handshakes', metric: '<12ms', desc: 'standard protocol streams' },
      { title: 'Resource Registry', metric: '20+ tools', desc: 'dynamic runtime capability discovery' }
    ]
  },
  {
    id: 4,
    title: 'Full-Stack Orchestration',
    subtitle: 'High-Performance Operations',
    icon: Code,
    accent: 'gold',
    glowColor: 'rgba(212, 175, 55, 0.25)',
    strokeColor: '#D4AF37',
    x: 85,
    y: 65,
    capabilities: ['Node & Express Systems', 'PostgreSQL Relationships', 'MERN Stack Coherence', 'System Schemas'],
    brief: 'Sculpting reactive Client applications linked securely to optimized server clusters and resilient database engines.',
    systemDetails: [
      { title: 'Query Throughput', metric: '10k RPS', desc: 'efficient connection pooling' },
      { title: 'State Rehydration', metric: 'Instant', desc: 'atomic state transitions' }
    ]
  },
  {
    id: 5,
    title: 'Product Synthesis',
    subtitle: 'Interactive AI Products',
    icon: Workflow,
    accent: 'lavender',
    glowColor: 'rgba(139, 92, 246, 0.25)',
    strokeColor: '#8B5CF6',
    x: 50,
    y: 84,
    capabilities: ['Real-time Event Hooks', 'Micro-Frontend Modulars', 'Premium Glass Interfaces', 'Smooth Storytelling'],
    brief: 'Translating advanced capabilities into gorgeous, seamless digital experiences that feel human and organic.',
    systemDetails: [
      { title: 'Render Frame rate', metric: '60fps', desc: 'GPU-bound paint routines' },
      { title: 'UX Delight Rating', metric: '9.8/10', desc: 'micro-animations & smooth scrolling' }
    ]
  }
];

/* ──────────────────────────────────────────────────────────
   INDIVIDUAL NODE MICRO-SIMULATIONS
   ────────────────────────────────────────────────────────── */

// 1. AI Systems & Agents: Drifting Neural Network (Canvas)
const NeuralNetworkCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 250);
    let height = (canvas.height = 120);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 250;
      height = canvas.height = 120;
    };
    window.addEventListener('resize', handleResize);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 2 + 1
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 45) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[j].x); // Wait, should be particles[i].y for line drawing!
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl opacity-75" />;
};

// 2. RAG & Vector Engine: Document stream slide
const DocumentStream = () => {
  return (
    <div className="relative w-full h-24 bg-luxury-charcoal/5 rounded-xl overflow-hidden border border-luxury-charcoal/5 flex items-center justify-between px-4">
      {/* Knowledge Base Core */}
      <div className="flex flex-col items-center justify-center z-10 bg-white shadow-sm border border-luxury-gold/20 w-12 h-12 rounded-lg">
        <Database className="w-5 h-5 text-luxury-gold animate-pulse" />
        <span className="text-[7px] font-bold text-luxury-muted mt-0.5 uppercase tracking-widest">INDEX</span>
      </div>

      {/* Floating traveling docs */}
      <div className="absolute right-0 left-12 top-0 bottom-0 overflow-hidden pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ x: 120, opacity: 0, scale: 0.8 }}
            animate={{
              x: [120, -10],
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1, 1, 0.8]
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: i * 0.9,
              ease: 'linear'
            }}
            className="absolute top-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs px-2 py-1 rounded-md border border-luxury-beige shadow-xs"
          >
            <Layers className="w-3 h-3 text-luxury-gold" />
            <span className="text-[8px] font-semibold text-luxury-charcoal font-mono">doc_chunk_{i}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="text-[9px] font-mono text-luxury-muted z-10 flex flex-col items-end pr-1 gap-0.5">
        <span className="text-luxury-charcoal font-bold">RAG Retrieval</span>
        <span>Re-ranking active</span>
      </div>
    </div>
  );
};

// 3. MCP Node: Client-Host signaling
const MCPEcosystem = () => {
  return (
    <div className="relative w-full h-24 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 flex items-center justify-around overflow-hidden px-2">
      {/* Central Host */}
      <div className="flex flex-col items-center justify-center p-1 bg-white border border-luxury-rose/25 rounded-md shadow-xs w-11 h-11 z-10">
        <Server className="w-4 h-4 text-luxury-rose" />
        <span className="text-[6px] font-bold text-luxury-muted uppercase mt-0.5">Host Context</span>
      </div>

      {/* Interconnect Lines and Pulses */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <line x1="25%" y1="50%" x2="75%" y2="25%" stroke="rgba(229, 168, 166, 0.25)" strokeWidth="1" strokeDasharray="2,2" />
        <line x1="25%" y1="50%" x2="75%" y2="75%" stroke="rgba(229, 168, 166, 0.25)" strokeWidth="1" strokeDasharray="2,2" />

        {/* Pulsing signal dots */}
        <circle r="2" fill="#E5A8A6">
          <animateMotion path="M 30,45 L 85,22 M 85,22 L 30,45" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="2" fill="#E5A8A6">
          <animateMotion path="M 30,45 L 85,68 M 85,68 L 30,45" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Tool Servers */}
      <div className="flex flex-col gap-2.5 z-10">
        <div className="flex items-center gap-1.5 bg-white border border-luxury-beige rounded-sm px-1.5 py-0.5 shadow-2xs">
          <Terminal className="w-2.5 h-2.5 text-luxury-rose" />
          <span className="text-[7px] font-bold font-mono text-luxury-charcoal">shell_tool</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-luxury-beige rounded-sm px-1.5 py-0.5 shadow-2xs">
          <Shield className="w-2.5 h-2.5 text-luxury-rose" />
          <span className="text-[7px] font-bold font-mono text-luxury-charcoal">secure_fs</span>
        </div>
      </div>
    </div>
  );
};

// 4. Full-Stack Node: Active API traffic flow
const FullStackTraffic = () => {
  return (
    <div className="relative w-full h-24 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 flex items-center justify-between px-3 overflow-hidden">
      {/* Frontend client block */}
      <div className="w-10 h-10 bg-white border border-luxury-gold/25 rounded-md flex flex-col items-center justify-center shadow-2xs z-10">
        <div className="flex gap-0.5 mb-1">
          <div className="w-1 h-1 rounded-full bg-red-400" />
          <div className="w-1 h-1 rounded-full bg-yellow-400" />
          <div className="w-1 h-1 rounded-full bg-green-400" />
        </div>
        <span className="text-[6px] font-bold text-luxury-muted uppercase">REACT</span>
      </div>

      {/* SVG Connecting Tracks */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <path d="M 40,48 Q 60,25 80,48" fill="none" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
        <path d="M 40,48 Q 60,70 80,48" fill="none" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />

        {/* Traveling data packets */}
        <circle r="2.5" fill="#D4AF37">
          <animateMotion path="M 40,48 Q 60,25 80,48" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#8B5CF6">
          <animateMotion path="M 80,48 Q 60,70 40,48" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Backend / Database server */}
      <div className="w-10 h-10 bg-white border border-luxury-lavender/25 rounded-md flex flex-col items-center justify-center shadow-2xs z-10">
        <Database className="w-3.5 h-3.5 text-luxury-lavender animate-pulse" />
        <span className="text-[6px] font-bold text-luxury-muted uppercase">POSTGRES</span>
      </div>
    </div>
  );
};

// 5. Product Synthesis: Overlapping Parallax Glass Cards
const FloatingGlassCards = () => {
  return (
    <div className="relative w-full h-24 bg-luxury-charcoal/5 rounded-xl border border-luxury-charcoal/5 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-radial from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Card 1 (Bottom Left, slow drift) */}
      <motion.div
        animate={{
          y: [2, -4, 2],
          x: [-1, 1, -1]
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute bottom-2 left-6 w-20 h-12 bg-white/80 border border-luxury-beige/50 rounded shadow-xs z-10 flex flex-col p-1 px-1.5 text-left"
      >
        <div className="w-6 h-1 bg-luxury-rose/30 rounded-xs mb-1" />
        <div className="w-10 h-0.5 bg-luxury-charcoal/10 rounded-xs mb-0.5" />
        <div className="w-8 h-0.5 bg-luxury-charcoal/10 rounded-xs" />
      </motion.div>

      {/* Card 2 (Center Stack, primary focus) */}
      <motion.div
        animate={{
          y: [-3, 3, -3],
          x: [1, -1, 1]
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute w-24 h-14 bg-white border border-luxury-gold/30 rounded-md shadow-sm z-20 flex flex-col justify-between p-1.5 text-left"
      >
        <div className="flex items-center justify-between border-b border-luxury-beige/25 pb-0.5 mb-1">
          <span className="text-[6px] font-bold text-luxury-charcoal font-sans uppercase">Synthetic UX</span>
          <Zap className="w-1.5 h-1.5 text-luxury-gold fill-luxury-gold" />
        </div>
        <div className="space-y-0.5">
          <div className="w-12 h-1 bg-luxury-lavender/25 rounded-xs" />
          <div className="w-14 h-0.5 bg-luxury-charcoal/10 rounded-xs" />
        </div>
        <div className="w-full flex justify-end">
          <div className="w-4 h-2 bg-luxury-charcoal text-white rounded-2xs text-[4px] font-extrabold flex items-center justify-center">GO</div>
        </div>
      </motion.div>

      {/* Card 3 (Right Behind, slow float) */}
      <motion.div
        animate={{
          y: [1, -3, 1],
          x: [0.5, -0.5, 0.5]
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-2 right-4 w-18 h-10 bg-white/70 border border-luxury-beige/35 rounded shadow-2xs z-0 flex flex-col p-1 px-1.5 text-left opacity-80"
      >
        <div className="w-4 h-1 bg-luxury-gold/25 rounded-xs mb-1" />
        <div className="w-8 h-0.5 bg-luxury-charcoal/10 rounded-xs mb-0.5" />
      </motion.div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
   MAIN AI ENGINEERING LAB COMPONENT
   ────────────────────────────────────────────────────────── */

export default function AIEngineeringLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const [activeNode, setActiveNode] = useState<number | null>(null);

  useEffect(() => {
    // Reveal animation for connection lines and core using GSAP ScrollTrigger
    const svgLines = containerRef.current?.querySelectorAll('.constellation-path');
    const nodes = containerRef.current?.querySelectorAll('.lab-node-wrapper');

    if (!svgLines || !nodes) return;

    // Draw paths dynamically as the section enters the viewport
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        end: 'bottom 80%',
        scrub: 1.2,
      }
    });

    // Animate central core lighting up
    tl.fromTo(coreRef.current,
      { scale: 0.8, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'back.out(1.5)' }
    );

    // Stagger SVG constellation paths reveal
    tl.fromTo(svgLines,
      { strokeDashoffset: 100 },
      { strokeDashoffset: 0, stagger: 0.08, duration: 1.2, ease: 'power2.out' },
      '-=0.3'
    );

    // Stagger Satellite Nodes reveal
    tl.fromTo(nodes,
      { y: 35, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.8, ease: 'power1.out' },
      '-=0.8'
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  // Helper to render node micro-simulations based on node ID
  const renderNodeSimulation = (id: number) => {
    switch (id) {
      case 1:
        return <NeuralNetworkCanvas />;
      case 2:
        return <DocumentStream />;
      case 3:
        return <MCPEcosystem />;
      case 4:
        return <FullStackTraffic />;
      case 5:
        return <FloatingGlassCards />;
      default:
        return null;
    }
  };

  return (
    <section
      id="tech-stack"
      ref={containerRef}
      className="w-full py-28 md:py-36 bg-luxury-ivory text-luxury-charcoal relative overflow-hidden border-t border-luxury-beige/35"
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.25] mix-blend-overlay z-0" />

      {/* Ambient background blur circles */}
      <div className="absolute top-1/4 left-1/5 w-[350px] h-[350px] bg-luxury-gold/5 blur-[90px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] bg-luxury-lavender/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col items-center">
        
        {/* Editorial Heading Section */}
        <div className="max-w-xl text-center space-y-4 mb-20 md:mb-24">
          <div className="flex items-center justify-center gap-2">
            <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-2.5 py-1 rounded-md bg-luxury-gold/5 border border-luxury-gold/15 shadow-2xs">
              03
            </span>
            <span className="text-xs uppercase tracking-widest font-extrabold text-luxury-muted">
              AI ENGINEERING LAB
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 text-gradient-editorial">
            Intelligent Systems Map.
          </h2>

          <p className="text-sm sm:text-base text-luxury-muted leading-relaxed font-sans m-0">
            A comprehensive mapping of capability nodes, neural agents, indexing frameworks, and Full-Stack mechanics operating in harmony.
          </p>
        </div>

        {/* ──────────────────────────────────────────────────────────
           DESKTOP: CONSTELLATION CONSOLE (Radial / SVG Graph Layout)
           ────────────────────────────────────────────────────────── */}
        <div className="hidden lg:block relative w-full h-[650px] max-w-5xl mx-auto mb-12">
          
          {/* SVG Overlay behind nodes for rendering interactive wireframes */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="line-gradient-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="line-gradient-rose" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#E5A8A6" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="line-gradient-lavender" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Constellation Connection Paths */}
            {labNodes.map((node) => {
              const isHovered = hoveredNode === node.id;
              const gradId = `url(#line-gradient-${node.accent})`;
              
              return (
                <g key={node.id}>
                  {/* Dynamic glow connection underlay */}
                  <line
                    x1="50%"
                    y1="46%"
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke={node.strokeColor}
                    strokeWidth={isHovered ? '2.5' : '1'}
                    strokeOpacity={isHovered ? '0.35' : '0.1'}
                    className="transition-all duration-300"
                  />

                  {/* Scrolling progressive draw path */}
                  <line
                    x1="50%"
                    y1="46%"
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke={gradId}
                    strokeWidth={isHovered ? '1.8' : '1'}
                    strokeDasharray="100"
                    strokeDashoffset="100"
                    className="constellation-path transition-all duration-300"
                  />

                  {/* Drifting packet dots along lines when hovered or active */}
                  {isHovered && (
                    <circle r="3" fill={node.strokeColor}>
                      <animateMotion
                        path={`M 50,46 L ${node.x},${node.y}`}
                        dur="1.2s"
                        repeatCount="indefinite"
                        calcMode="linear"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Mind / Builder Core Node */}
          <div
            ref={coreRef}
            className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full flex flex-col items-center justify-center z-20 bg-luxury-cream border-2 border-luxury-beige select-none cursor-pointer"
            style={{
              boxShadow: '0 0 45px rgba(212, 175, 55, 0.08), inset 0 2px 4px rgba(255, 255, 255, 0.8)'
            }}
          >
            {/* Soft breathing concentric waves */}
            <div className="absolute inset-0 rounded-full animate-ping-slow bg-luxury-gold/5 pointer-events-none" />
            <div className="absolute inset-2 rounded-full border border-luxury-gold/15 border-dashed animate-spin-slow pointer-events-none" />
            
            <Cpu className="w-7 h-7 text-luxury-gold mb-1 animate-pulse" />
            <span className="font-cabinet font-extrabold text-[13px] text-luxury-charcoal uppercase tracking-widest text-center mt-1 leading-none">
              Builder Core
            </span>
            <span className="font-sans font-semibold text-[8px] text-luxury-muted uppercase tracking-widest mt-1">
              DIGITAL MIND
            </span>
            
            <div className="absolute bottom-4 flex gap-1 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[6.5px] font-bold text-emerald-600 font-mono tracking-widest uppercase">ACTIVE</span>
            </div>
          </div>

          {/* Satellite Node Cards Layout */}
          {labNodes.map((node) => {
            const IconComponent = node.icon;
            const isHovered = hoveredNode === node.id;
            
            return (
              <div
                key={node.id}
                className="lab-node-wrapper absolute -translate-x-1/2 -translate-y-1/2 z-10 w-[275px]"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`
                }}
              >
                <div
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                  className={`editorial-card bg-white/95 backdrop-blur-md rounded-2xl p-5 text-left border cursor-pointer select-none relative overflow-hidden transition-all duration-400 ${
                    isHovered 
                      ? 'border-luxury-gold/25 shadow-md scale-[1.03] -translate-y-1.5' 
                      : 'border-luxury-beige/65 shadow-xs'
                  }`}
                  style={{
                    boxShadow: isHovered ? `0 16px 40px -10px ${node.glowColor}` : '0 2px 10px rgba(28,25,23,0.015)'
                  }}
                >
                  {/* Accent visual border top */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? node.strokeColor : '#E1E0CC',
                      opacity: isHovered ? 1 : 0.4
                    }}
                  />

                  {/* Header Row */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span 
                      className={`text-[8.5px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full font-mono transition-colors duration-300 ${
                        isHovered 
                          ? 'bg-luxury-charcoal text-white' 
                          : 'bg-luxury-charcoal/5 text-luxury-muted'
                      }`}
                    >
                      {node.subtitle}
                    </span>
                    <span 
                      className="w-8 h-8 rounded-lg flex items-center justify-center border border-luxury-beige transition-colors duration-300"
                      style={{
                        backgroundColor: isHovered ? `${node.strokeColor}10` : 'transparent',
                        borderColor: isHovered ? `${node.strokeColor}30` : '#E1E0CC',
                        color: isHovered ? node.strokeColor : '#78716C'
                      }}
                    >
                      <IconComponent className="w-4 h-4 transition-colors duration-300" />
                    </span>
                  </div>

                  {/* Card Title & Brief */}
                  <h3 className="text-sm font-extrabold font-cabinet text-luxury-charcoal tracking-tight leading-snug m-0">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-luxury-muted leading-relaxed font-sans mt-1.5 mb-4">
                    {node.brief}
                  </p>

                  {/* Simulated Inner Mechanism Box */}
                  <div className="relative w-full mb-3.5 select-none pointer-events-none">
                    {renderNodeSimulation(node.id)}
                  </div>

                  {/* Expand / Capabilities block */}
                  <div className="space-y-2 border-t border-luxury-beige/35 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {node.capabilities.slice(0, 2).map((cap) => (
                        <span 
                          key={cap}
                          className="text-[9px] font-semibold text-luxury-charcoal bg-luxury-charcoal/5 border border-luxury-charcoal/5 px-2 py-0.5 rounded-md"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Additional Detailed Flyout Panel */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="absolute left-1/2 -translate-x-1/2 top-[102%] w-[275px] bg-white border border-luxury-gold/15 rounded-xl p-4 shadow-lg z-30 select-none pointer-events-none text-left"
                    >
                      <h4 className="text-[10px] font-extrabold text-luxury-gold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-mono">
                        <Zap className="w-3 h-3 text-luxury-gold fill-luxury-gold" />
                        System Architecture Metrics
                      </h4>
                      <div className="grid grid-cols-2 gap-3 mb-2.5">
                        {node.systemDetails.map((det) => (
                          <div key={det.title} className="bg-luxury-charcoal/5 rounded-lg p-2 border border-luxury-charcoal/5">
                            <span className="text-[7.5px] font-extrabold text-luxury-muted uppercase block">{det.title}</span>
                            <span className="text-xs font-bold text-luxury-charcoal mt-0.5 block">{det.metric}</span>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-1">
                        <span className="text-[7.5px] font-extrabold text-luxury-muted uppercase block mb-1">Active Architecture</span>
                        {node.capabilities.map((cap) => (
                          <div key={cap} className="flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-luxury-gold" />
                            <span className="text-[9px] font-medium text-luxury-charcoal leading-none">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ──────────────────────────────────────────────────────────
           MOBILE & TABLET: CASCADING PIPELINE (Vertical Cascade Stack)
           ────────────────────────────────────────────────────────── */}
        <div className="lg:hidden w-full max-w-md relative flex flex-col items-center gap-8 py-4">
          
          {/* Vertical Pipeline Connector Line */}
          <div className="absolute top-0 bottom-0 left-6 w-[2px] bg-luxury-beige z-0">
            {/* Glowing active animation along the line */}
            <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-luxury-gold via-luxury-rose to-transparent animate-pulse" />
          </div>

          {/* Central Mind core representation (starts the mobile flow) */}
          <div className="relative self-start pl-1 flex items-center gap-3.5 z-10 select-none">
            <div className="w-10 h-10 rounded-full border border-luxury-gold/30 bg-white flex items-center justify-center shadow-xs">
              <Cpu className="w-4 h-4 text-luxury-gold animate-pulse" />
            </div>
            <div className="text-left">
              <span className="text-[8px] font-bold text-luxury-gold uppercase tracking-wider font-mono">PIPELINE CORE</span>
              <h4 className="text-xs font-extrabold text-luxury-charcoal font-cabinet uppercase tracking-widest mt-0.5">BUILDER BRAIN</h4>
            </div>
          </div>

          {/* Stacking Node Cards */}
          {labNodes.map((node) => {
            const IconComponent = node.icon;
            const isOpen = activeNode === node.id;
            
            return (
              <div
                key={node.id}
                onClick={() => setActiveNode(isOpen ? null : node.id)}
                className="w-full relative z-10 pl-6 select-none"
              >
                {/* Visual node anchor point on the timeline path */}
                <div 
                  className={`absolute left-[-2px] top-6 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center`}
                  style={{
                    backgroundColor: isOpen ? node.strokeColor : '#FAF7F2',
                    borderColor: node.strokeColor,
                    boxShadow: isOpen ? `0 0 10px ${node.strokeColor}50` : 'none'
                  }}
                >
                  <div className={`w-1 h-1 rounded-full ${isOpen ? 'bg-white' : 'bg-transparent'}`} />
                </div>

                {/* Glass Card */}
                <div
                  className={`editorial-card bg-white border rounded-xl p-5 text-left transition-all duration-300 cursor-pointer ${
                    isOpen ? 'border-luxury-gold/25 shadow-md' : 'border-luxury-beige shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[7.5px] font-extrabold uppercase tracking-widest font-mono text-luxury-muted bg-luxury-charcoal/5 px-2 py-0.5 rounded-full">
                      {node.subtitle}
                    </span>
                    <span 
                      className="w-7 h-7 rounded-lg flex items-center justify-center border border-luxury-beige"
                      style={{
                        backgroundColor: `${node.strokeColor}10`,
                        borderColor: `${node.strokeColor}25`,
                        color: node.strokeColor
                      }}
                    >
                      <IconComponent className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-luxury-muted mt-1.5 mb-3 leading-relaxed">
                    {node.brief}
                  </p>

                  {/* Micro mechanism rendering */}
                  <div className="relative w-full mb-4 pointer-events-none select-none">
                    {renderNodeSimulation(node.id)}
                  </div>

                  {/* Capabilities tags */}
                  <div className="flex flex-wrap gap-1">
                    {node.capabilities.map((cap) => (
                      <span 
                        key={cap}
                        className="text-[8px] font-bold text-luxury-charcoal bg-luxury-charcoal/5 px-2 py-0.5 rounded-sm"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {/* Detailed system stats collapsible */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden border-t border-luxury-beige/35 mt-4 pt-4 space-y-3"
                      >
                        <span className="text-[7.5px] font-extrabold text-luxury-gold uppercase tracking-wider font-mono block">Architecture Metrics</span>
                        <div className="grid grid-cols-2 gap-2">
                          {node.systemDetails.map((det) => (
                            <div key={det.title} className="bg-luxury-charcoal/5 rounded-lg p-2">
                              <span className="text-[7px] font-extrabold text-luxury-muted uppercase block">{det.title}</span>
                              <span className="text-xs font-bold text-luxury-charcoal mt-0.5 block">{det.metric}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* ──────────────────────────────────────────────────────────
           CTA BRIDGE: Flowing connections leading to Featured Projects
           ────────────────────────────────────────────────────────── */}
        <div className="w-full max-w-xl text-center mt-20 md:mt-24 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-luxury-gold justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-ping" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest font-mono">LABORATORY ACTIVE SYNTHESIS</span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold font-cabinet text-luxury-charcoal tracking-tight m-0">
            Leading capabilities into live systems.
          </h3>

          <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed max-w-sm mx-auto m-0">
            Systems thinking isn't just theory. As connection nodes activate, they synthesize actual production-ready digital architectures.
          </p>

          <div className="pt-4 flex justify-center">
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5 rounded-full bg-luxury-charcoal hover:bg-luxury-charcoal/90 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider py-2.5 pl-6 pr-3.5 shadow-md transition-all duration-300 hover:gap-3"
            >
              Verify The Proof (Featured Projects)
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
