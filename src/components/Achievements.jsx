import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Milestones"
          title="Achievements"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={achievement}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card glass-card-hover rounded-xl p-5 flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <Trophy className="w-4 h-4 text-violet-400" />
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {achievement}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
