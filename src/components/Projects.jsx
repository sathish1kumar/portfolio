import { motion } from 'framer-motion';
import { Github, ExternalLink, Calendar, ShieldCheck, ShoppingBag } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_THUMBNAIL_ICONS = {
  'dna-steganography': ShieldCheck,
  shopsphere: ShoppingBag,
};

export default function Projects() {
  const isDev = import.meta.env.DEV;

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Engineering Work"
          title="Featured Projects"
          subtitle="Selected software engineering projects demonstrating backend architecture, security, and full-stack development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => {
            const ThumbIcon = PROJECT_THUMBNAIL_ICONS[project.id] || ShieldCheck;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Project visual header */}
                <div
                  className={`relative h-44 bg-gradient-to-br ${project.accent} border-b border-slate-800/80 p-6 flex flex-col justify-between overflow-hidden`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 2px 2px, #94a3b8 1px, transparent 0)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-950/70 border border-slate-700/60 text-violet-300">
                      {project.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-950/70 border border-slate-700/60 flex items-center justify-center">
                      <ThumbIcon className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>

                  <div className="relative flex items-center gap-2 text-xs font-mono text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{project.duration}</span>
                  </div>
                </div>

                {/* Project body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      {project.name}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm text-slate-300 leading-relaxed">
                      {project.description.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/90 border border-slate-800 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  {(project.githubUrl || project.liveUrl || isDev) && (
                    <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        isDev && (
                          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono bg-slate-900/40 border border-dashed border-slate-700 text-slate-500">
                            <Github className="w-3.5 h-3.5" />
                            <span>Add githubUrl in portfolioData.js</span>
                          </span>
                        )
                      )}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gradient inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        isDev && (
                          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono bg-slate-900/40 border border-dashed border-slate-700 text-slate-500">
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Add liveUrl in portfolioData.js</span>
                          </span>
                        )
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
