import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Terminal, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CODING_PROFILES } from '../data/portfolioData';

const PROFILE_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
  GeeksforGeeks: Terminal,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Coding Profiles"
          title="Problem Solving & Profiles"
          subtitle="300+ Problems Solved across GeeksforGeeks and LeetCode."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CODING_PROFILES.map((profile, idx) => {
            const Icon = PROFILE_ICONS[profile.name] || Code2;
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-violet-400" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {profile.name}
                  </h3>
                  <p className="text-xs font-mono text-blue-400 mt-1">
                    {profile.handle}
                  </p>
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                    {profile.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
