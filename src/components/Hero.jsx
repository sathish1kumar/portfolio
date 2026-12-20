import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Code2,
  Terminal,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: PERSONAL_INFO.socials.github,
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: PERSONAL_INFO.socials.linkedin,
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    href: PERSONAL_INFO.socials.leetcode,
    icon: Code2,
  },
  {
    name: 'GeeksforGeeks',
    href: PERSONAL_INFO.socials.geeksforgeeks,
    icon: Terminal,
  },
  {
    name: 'Email',
    href: PERSONAL_INFO.socials.email,
    icon: Mail,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      {/* Subtle background glow and abstract grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/4 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-mono text-slate-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open to Software Engineer &amp; SDE Opportunities</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-4 text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {PERSONAL_INFO.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFilename}
              className="glass-card inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:border-violet-500/40 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={name === 'Email' ? undefined : '_blank'}
                rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={name}
                className="glass-card inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:border-violet-500/40 transition-all"
              >
                <Icon className="w-4 h-4 text-violet-400" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
