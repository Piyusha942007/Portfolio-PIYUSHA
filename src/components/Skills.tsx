import { motion } from 'framer-motion';
import { Code, Cpu, Layers } from 'lucide-react';

const skillGroups = [
  {
    title: 'Full-Stack Core',
    desc: 'Crafting responsive client interfaces and high-performance server architectures.',
    icon: Code,
    color: 'from-luxury-gold to-luxury-rose',
    skills: ['MERN Stack', 'React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'AI Intelligence',
    desc: 'Deploying strategic models, reasoning agent chains, and vector indexers.',
    icon: Cpu,
    color: 'from-luxury-lavender to-luxury-rose',
    skills: ['LLM Applications', 'RAG Systems', 'AI Agents', 'MCP Servers'],
  },
  {
    title: 'Databases & Systems',
    desc: 'Modeling structured relation engines and designing solid schemas.',
    icon: Layers,
    color: 'from-luxury-gold to-luxury-lavender',
    skills: ['PostgreSQL', 'SQL', 'Relational Schemas', 'Query Tuning'],
  },
];

export default function Skills() {
  return (
    <section id="tech-stack" className="w-full py-24 md:py-36 bg-luxury-ivory text-luxury-charcoal border-t border-luxury-beige/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Block */}
        <div className="max-w-xl text-left space-y-4 mb-16">
          <div className="flex items-center gap-2">
            <span className="font-cabinet font-extrabold text-xs text-luxury-gold px-2.5 py-1 rounded-md bg-luxury-gold/5 border border-luxury-gold/10">
              02
            </span>
            <span className="text-xs uppercase tracking-widest font-extrabold text-luxury-muted">
              TECH STACK
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cabinet tracking-tight leading-tight m-0 text-gradient-editorial">
            Curating Core Capabilities.
          </h2>

          <p className="text-sm sm:text-base text-luxury-muted leading-relaxed font-sans m-0">
            A specialized collection of modern technologies and advanced AI methodologies 
            sculpted to deliver production-ready scalability.
          </p>
        </div>

        {/* Dynamic Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="editorial-card glass p-8 rounded-2xl flex flex-col justify-between items-start text-left relative overflow-hidden group min-h-[400px]"
              >
                {/* Visual gradient backdrop strip */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${group.color}`} />

                <div className="space-y-6 w-full">
                  {/* Icon Block */}
                  <div className="w-10 h-10 rounded-xl bg-luxury-charcoal text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-4.5 h-4.5" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold font-cabinet tracking-tight text-luxury-charcoal leading-snug m-0">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed font-sans m-0">
                      {group.desc}
                    </p>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2.5 pt-8 w-full">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-luxury-charcoal/5 border border-luxury-charcoal/10 text-luxury-charcoal text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors duration-300 hover:bg-luxury-gold/10 hover:border-luxury-gold/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
