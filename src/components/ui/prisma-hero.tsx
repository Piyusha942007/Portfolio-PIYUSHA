import { motion, useInView } from "framer-motion";
import { ArrowRight, FileText, GitBranch, Link2 } from "lucide-react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block relative font-cabinet font-medium"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="absolute top-[0.62em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${w.className ?? ""}`}
          style={{ marginRight: "0.25em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- PrismaHero Component ---------------- */
const navItems = [
  { label: "Home", href: "#home" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills-orbit" },
  { label: "Projects", href: "#projects" },
  { label: "Connect", href: "#connect" }
];

const profileActions = [
  { label: "GitHub", href: "https://github.com/Piyusha942007", icon: GitBranch },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/piyusha-amrutkar-901918328/", icon: Link2 },
  { label: "Resume", href: "/Resume.pdf", icon: FileText }
];

const PrismaHero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 3D perspective transition as we scroll past the Hero
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      }
    });

    // Animate the full-bleed video block to tilt backward in 3D, shrink, round corners, and fade out
    tl.to(cardRef.current, {
      rotateX: -14,
      scale: 0.86,
      borderRadius: "28px",
      borderColor: "rgba(225, 224, 204, 0.25)",
      borderWidth: "1px",
      y: -60,
      opacity: 0.12,
      ease: "power1.inOut"
    }, 0);

    // Fade out and translate text and nav elements up
    tl.to(navbarRef.current, {
      y: -60,
      opacity: 0,
      ease: "power1.out"
    }, 0);

    tl.to(titleRef.current, {
      y: -100,
      opacity: 0,
      ease: "power1.out"
    }, 0);

    tl.to(detailsRef.current, {
      y: -100,
      opacity: 0,
      ease: "power1.out"
    }, 0);

    return () => {
      tl.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="home"
      className="h-screen w-full bg-luxury-ivory relative overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      
      {/* 3D-Tilting Card Wrapper (Initially 100% full screen edge-to-edge) */}
      <div 
        ref={cardRef}
        className="absolute inset-0 h-full w-full overflow-hidden border border-transparent bg-black z-0"
        style={{ transformOrigin: "50% 10%" }}
      >
        
        {/* Background Video (Custom Golden-Hour Floating Island with Female Builder) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover scale-[1.01]"
          src="/Modify_the_existing_hero_backg.mp4"
        />

        {/* Noise overlay matching the Prisma vector grain mix */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.45] mix-blend-overlay z-10" />

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/65 z-10" />

      </div>

      {/* Navbar (Stays fixed relative to the screen wrapper, but scrolls out elegantly) */}
      <nav 
        ref={navbarRef}
        className="absolute left-1/2 top-0 z-30 w-full max-w-5xl -translate-x-1/2 px-3 sm:px-5"
      >
        <div className="flex flex-col gap-2 rounded-b-2xl bg-black/90 px-3 py-2.5 shadow-md backdrop-blur-md md:rounded-b-3xl md:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-3">
            <a href="#home" className="flex shrink-0 items-center gap-2 text-[#E1E0CC]">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E1E0CC] font-cabinet text-sm font-extrabold text-black">
                P
              </span>
              <span className="text-xs font-cabinet font-extrabold tracking-wide">
                Piyusha
              </span>
            </a>

            <div className="flex items-center gap-1.5 lg:hidden">
              {profileActions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.href.startsWith("#") ? undefined : "_blank"}
                    rel={action.href.startsWith("#") ? undefined : "noopener noreferrer"}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E1E0CC]/15 text-[#E1E0CC]/80 transition-all hover:border-[#E1E0CC]/40 hover:bg-[#E1E0CC]/10 hover:text-[#E1E0CC]"
                    aria-label={action.label}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex w-full items-center justify-center gap-3 overflow-x-auto whitespace-nowrap pb-0.5 lg:w-auto lg:gap-6 lg:overflow-visible lg:pb-0 xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[10px] font-semibold transition-colors sm:text-xs md:text-sm tracking-wide"
                style={{ color: "rgba(225, 224, 204, 0.8)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E1E0CC")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)")}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-1.5 lg:flex">
            {profileActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.href.startsWith("#") ? undefined : "_blank"}
                  rel={action.href.startsWith("#") ? undefined : "noopener noreferrer"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E1E0CC]/15 text-[#E1E0CC]/80 transition-all hover:border-[#E1E0CC]/40 hover:bg-[#E1E0CC]/10 hover:text-[#E1E0CC]"
                  aria-label={action.label}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero Overlaid Typography & Interactive Buttons */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 sm:px-8 sm:pb-8 md:px-12 md:pb-10 z-10 pointer-events-none">
        <div className="grid grid-cols-12 items-end gap-6 w-full max-w-7xl mx-auto">
          
          {/* Bottom Left: Giant low-leading heading brand text */}
          <div ref={titleRef} className="col-span-12 lg:col-span-8 pointer-events-auto">
            <h1
              className="font-medium leading-[0.85] tracking-[-0.07em] text-[22vw] sm:text-[20vw] md:text-[18vw] lg:text-[16vw] xl:text-[15vw] 2xl:text-[15vw] select-none"
              style={{ color: "#E1E0CC" }}
            >
              <WordsPullUp text="Piyusha" showAsterisk />
            </h1>
          </div>

          {/* Bottom Right: Description and Action button */}
          <div ref={detailsRef} className="col-span-12 flex flex-col gap-5 pb-2 sm:pb-4 lg:col-span-4 lg:pb-6 pointer-events-auto">
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-base leading-relaxed"
              style={{ color: "rgba(225, 224, 204, 0.9)" }}
            >
              Piyusha is a strategic full-stack engineer and AI developer building intelligent, 
              human-centered realities bound not by place or status but by a strategic hunger 
              to sculpt systems through unique perspectives.
            </motion.p>

            <motion.a
              href="#connect"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group inline-flex items-center gap-2 self-end rounded-full bg-white py-1.5 pl-6 pr-2 text-xs font-bold text-black transition-all hover:gap-3 hover:bg-[#E1E0CC] shadow-md"
            >
              Let's Connect
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
                <ArrowRight className="h-4 w-4" style={{ color: "#E1E0CC" }} />
              </span>
            </motion.a>

          </div>
        </div>
      </div>

    </section>
  );
};

export { PrismaHero };
