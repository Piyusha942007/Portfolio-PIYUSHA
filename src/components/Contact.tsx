import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Download,
  Eye,
  FileText,
  GitBranch,
  Link2,
  Mail,
  Sparkles
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const resumeUrl = '/Resume.pdf';

const socialLinks = [
  {
    title: 'LinkedIn',
    desc: "Let's connect professionally",
    value: 'piyusha-amrutkar-901918328',
    buttonText: 'View LinkedIn Profile',
    href: 'https://www.linkedin.com/in/piyusha-amrutkar-901918328/',
    icon: Link2,
    accent: '#D4AF37'
  },
  {
    title: 'GitHub',
    desc: 'Explore my code and experiments',
    value: 'Piyusha942007',
    buttonText: 'View GitHub Profile',
    href: 'https://github.com/Piyusha942007',
    icon: GitBranch,
    accent: '#8B5CF6'
  },
  {
    title: 'Email',
    desc: 'Reach out directly',
    value: 'piyushaamrutkar41@gmail.com',
    buttonText: 'Email Directly',
    href: 'mailto:piyushaamrutkar41@gmail.com',
    icon: Mail,
    accent: '#E5A8A6'
  }
];

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '#connect .contact-fade',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#connect',
            start: 'top 78%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const openResume = () => {
    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={containerRef}
      id="connect"
      className="w-full min-h-screen md:h-screen md:min-h-0 bg-gradient-to-b from-[#FAF7F2] via-luxury-cream to-[#F8F4EE] text-luxury-charcoal px-6 py-10 sm:px-10 md:py-6 lg:px-12 lg:py-8 relative overflow-hidden select-none flex items-center"
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay z-10" />
      <div className="absolute top-[18%] left-[8%] w-[360px] h-[360px] rounded-full bg-luxury-gold/5 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[12%] right-[8%] w-[360px] h-[360px] rounded-full bg-luxury-lavender/4 blur-[110px] pointer-events-none" />

      <div className="relative z-20 w-full max-w-6xl mx-auto text-center">
        <div className="contact-fade space-y-3 mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-luxury-gold/15 bg-white/55 px-3 py-1 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-luxury-gold" />
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-luxury-muted">
              Final Connection
            </span>
          </div>

          <h2 className="m-0 font-cabinet text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[52px] bg-gradient-to-r from-luxury-charcoal via-luxury-muted to-luxury-charcoal bg-clip-text text-transparent">
            Let's Build Something Amazing
          </h2>

          <p className="mx-auto m-0 max-w-2xl text-sm leading-relaxed text-luxury-muted md:text-[13px] lg:text-sm font-light">
            Always open to exciting projects, collaborations, hackathons, internships, freelance opportunities, and conversations around technology, AI, and startups.
          </p>
        </div>

        <div className="contact-fade mt-6 md:mt-5 mx-auto max-w-xl rounded-2xl border border-luxury-beige/45 bg-white/60 px-6 py-4 shadow-sm">
          <h3 className="m-0 font-cabinet text-2xl font-extrabold tracking-widest text-luxury-charcoal">
            PIYUSHA
          </h3>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono font-extrabold uppercase tracking-wider text-luxury-gold">
            <span>Full Stack Developer</span>
            <span className="text-luxury-beige">/</span>
            <span>AI Systems Builder</span>
            <span className="text-luxury-beige">/</span>
            <span>Startup Enthusiast</span>
          </div>
          <p className="mx-auto mt-2 m-0 max-w-md text-xs leading-relaxed text-luxury-muted">
            I enjoy building meaningful digital products, exploring AI-powered systems, and turning ideas into real-world solutions.
          </p>
        </div>

        <div className="contact-fade mt-6 md:mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-luxury-beige/45 bg-white/70 p-5 md:p-4 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-white hover:shadow-lg flex flex-col justify-between min-h-[210px]"
                style={{ boxShadow: `0 10px 28px rgba(28,25,23,0.025)` }}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border bg-[#FBF9F4] transition-all duration-300 group-hover:shadow-md"
                      style={{ borderColor: `${item.accent}35`, color: item.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h4 className="mt-5 m-0 font-cabinet text-xl font-extrabold text-luxury-charcoal">
                    {item.title}
                  </h4>
                  <p className="mt-1 m-0 text-xs leading-relaxed text-luxury-muted font-sans font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-luxury-beige/25">
                  <span className="block text-[10px] font-mono text-stone-500 font-bold mb-1.5 truncate select-text" onClick={(e) => e.stopPropagation()}>
                    {item.value}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-extrabold uppercase text-luxury-gold tracking-wider group-hover:text-stone-900 transition-colors">
                    {item.buttonText}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
            );
          })}

          <div
            role="link"
            tabIndex={0}
            onClick={openResume}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') openResume();
            }}
            className="group rounded-2xl border border-luxury-gold/35 bg-white p-5 md:p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-xl cursor-pointer"
            style={{ boxShadow: '0 18px 44px rgba(212,175,55,0.10)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-luxury-gold/35 bg-luxury-gold/10 text-luxury-gold transition-all duration-300 group-hover:shadow-md">
                <FileText className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-luxury-gold/10 px-2.5 py-1 text-[8px] font-mono font-extrabold uppercase tracking-widest text-luxury-gold">
                Premium
              </span>
            </div>

            <h4 className="mt-5 m-0 font-cabinet text-xl font-extrabold text-luxury-charcoal">
              Resume
            </h4>
            <p className="mt-1 m-0 text-xs leading-relaxed text-luxury-muted">
              View my experience and projects
            </p>
            <p className="mt-3 m-0 text-[10px] font-mono font-extrabold text-luxury-gold">
              Resume.pdf
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full bg-luxury-charcoal px-3 py-2 text-[9px] font-mono font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-luxury-gold"
              >
                <Eye className="h-3.5 w-3.5" />
                View Resume
              </a>
              <a
                href={resumeUrl}
                download
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full border border-luxury-beige bg-[#FBF9F4] px-3 py-2 text-[9px] font-mono font-extrabold uppercase tracking-wider text-luxury-charcoal transition-colors hover:border-luxury-gold/40 hover:text-luxury-gold"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>
        </div>

        <div className="contact-fade mt-6 md:mt-5 flex flex-wrap justify-center gap-2.5">
          {['2x Hackathon Winner', 'Top 25 International Hackathon Team', 'Full Stack Developer', 'AI Systems Builder'].map((stat) => (
            <span
              key={stat}
              className="rounded-full border border-luxury-beige/55 bg-white/55 px-3 py-1.5 text-[9px] font-mono font-extrabold uppercase tracking-wider text-luxury-muted shadow-2xs"
            >
              {stat}
            </span>
          ))}
        </div>

        <div className="contact-fade mt-6 md:mt-5">
          <p className="m-0 font-cabinet text-lg font-extrabold text-luxury-charcoal">
            Thanks for stopping by.
          </p>
          <p className="mt-1 m-0 text-[10px] font-mono font-bold uppercase tracking-widest text-stone-400">
            Designed and built by Piyusha.
          </p>
        </div>
      </div>
    </section>
  );
}
