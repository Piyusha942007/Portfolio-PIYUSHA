import { motion } from 'framer-motion';
import { Compass, Sparkles, Heart, Eye } from 'lucide-react';

const traits = [
  {
    title: 'Creative Mindset',
    desc: 'Approaching technical complexities with a fresh, artistic perspective, blending code and layout.',
    icon: Sparkles,
  },
  {
    title: 'Strategic Thinker',
    desc: 'Planning product flows and engineering logic to solve high-impact, long-term problems.',
    icon: Compass,
  },
  {
    title: 'Builder Core',
    desc: 'Loves technology, minimal layouts, and high-performance execution. Hungry to turn raw concepts into digital realities.',
    icon: Heart,
  },
  {
    title: 'Curious Learner',
    desc: 'Constantly dissecting new systems, from database infrastructures to the latest RAG AI pipelines.',
    icon: Eye,
  },
];

export default function About() {
  return (
    <section id="our-story" className="w-full py-24 md:py-36 bg-luxury-ivory text-luxury-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Split Grid Column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Side: Editorial Typography Headers */}
          <div className="lg:col-span-5 space-y-6 md:sticky md:top-28">
            <div className="flex items-center gap-2">
              <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-2.5 py-1 rounded-md bg-luxury-gold/5 border border-luxury-gold/10">
                01
              </span>
              <span className="text-xs uppercase tracking-widest font-extrabold text-luxury-muted">
                OUR STORY
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 text-gradient-editorial">
              Engineering Digital Experiences With Heart.
            </h2>

            <p className="text-sm sm:text-base text-luxury-muted leading-relaxed font-sans max-w-md m-0">
              Piyusha is a developer based in Pune, India, driven by the challenge of bridging 
              the gap between complex artificial intelligence and elegant, human-centered web applications.
            </p>

            {/* Glowing Goal Card */}
            <div className="editorial-card glass px-6 py-6 rounded-2xl border border-luxury-gold/10 bg-luxury-gold/[0.01] mt-6">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-luxury-gold block mb-1">
                FUTURE GOAL
              </span>
              <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed m-0 font-medium font-sans">
                Build scalable AI-powered products and become a successful freelancer 
                while pursuing cutting-edge full-stack architectures that empower builders.
              </p>
            </div>
          </div>

          {/* Right Side: Mindset traits grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            {traits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-5%' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="editorial-card glass p-6 sm:p-8 rounded-2xl flex flex-col justify-start items-start text-left space-y-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-luxury-charcoal text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-4.5 h-4.5" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold font-cabinet tracking-tight text-luxury-charcoal leading-snug m-0">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed m-0 font-sans">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
