import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Academic Background"
          title="Education"
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-8 max-w-3xl">
          {EDUCATION.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative glass-card glass-card-hover rounded-2xl p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-[#050816] border-2 border-violet-500 flex items-center justify-center"
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-violet-400 shrink-0" />
                  <h3 className="text-lg font-semibold text-white">
                    {item.degree}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300">
                  {item.period}
                </span>
              </div>

              <p className="mt-2 text-sm sm:text-base text-slate-300">
                {item.institution}
              </p>

              <p className="mt-3 text-sm font-mono text-blue-400 font-medium">
                {item.score}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
