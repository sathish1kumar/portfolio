import { motion } from 'framer-motion';
import { GraduationCap, Building2, Award, Code2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_INFO } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [GraduationCap, Building2, Award, Code2];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / Overview"
          title="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {ABOUT_INFO.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-slate-300 text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ABOUT_INFO.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="glass-card glass-card-hover rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      {item.value}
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
