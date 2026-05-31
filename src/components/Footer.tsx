import { ArrowUpRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Journey', href: '#journey' },
  { name: 'Skills', href: '#skills-orbit' },
  { name: 'Projects', href: '#projects' },
  { name: 'Connect', href: '#connect' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-luxury-ivory text-luxury-charcoal py-12 md:py-16 border-t border-luxury-beige/10 relative z-30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Upper footer grid */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-luxury-beige/10 pb-10">
          
          {/* Logo mark */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-luxury-gold via-luxury-rose to-luxury-lavender flex items-center justify-center font-clash font-semibold text-base text-white shadow-sm">
              P
            </div>
            <span className="font-cabinet font-extrabold text-base tracking-wide">
              Piyusha<span className="text-luxury-gold">.</span>
            </span>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-luxury-muted hover:text-luxury-charcoal transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

        </div>

        {/* Lower footer */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-8">
          <p className="text-[10px] sm:text-xs text-luxury-muted m-0 font-sans">
            &copy; {currentYear} Piyusha. All rights reserved. Sculpting Curiosity into Intelligent Creation.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Piyusha942007"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs font-semibold text-luxury-muted hover:text-luxury-charcoal flex items-center gap-1 transition-colors"
            >
              GitHub
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://www.linkedin.com/in/piyusha-amrutkar-901918328/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs font-semibold text-luxury-muted hover:text-luxury-charcoal flex items-center gap-1 transition-colors"
            >
              LinkedIn
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
