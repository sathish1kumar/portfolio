import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Credentials"
          title="Certifications"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/25 flex items-center justify-center mb-4">
                <BadgeCheck className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-violet-400">
                {cert.issuer}
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-white leading-snug">
                {cert.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
