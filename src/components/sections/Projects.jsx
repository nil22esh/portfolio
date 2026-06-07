import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import SectionHeader from '@ui/SectionHeader'
import { projects } from '@data/portfolioData'
import { fadeInUp, staggerContainer, cn } from '@utils'

const FILTERS = ['All', 'Featured', 'Live']

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = projects.filter(p => {
    if (filter === 'Featured') return p.featured
    if (filter === 'Live')     return p.status === 'live'
    return true
  })

  return (
    <section id="projects" className="section-pad">
      <div className="section-container">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          subtitle="A selection of my most impactful, production-ready work."
        />

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-all',
                filter === f
                  ? 'bg-accent text-white'
                  : 'border border-dark-border text-gray-400 hover:border-dark-border2 hover:text-white',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          layout
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      variants={fadeInUp}
      custom={index}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="card overflow-hidden flex flex-col group"
    >
      {/* Thumbnail */}
      <div className={`h-36 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
        <span className="text-5xl">{project.emoji}</span>
        <span className="absolute bottom-3 left-3 text-xs text-gray-500 uppercase tracking-widest font-mono">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-sm leading-snug">{project.title}</h3>
          <span className={project.status === 'live' ? 'badge-live' : 'badge-wip'}>
            {project.status === 'live' ? 'Live' : 'WIP'}
          </span>
        </div>

        <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {project.tags.map(tag => (
            <span key={tag} className="accent-tag text-[11px]">{tag}</span>
          ))}
        </div>

        <div className="flex gap-2 pt-2 border-t border-dark-border">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-violet text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
            >
              <ExternalLink size={12} /> Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 border border-dark-border hover:border-dark-border2 text-gray-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            <Github size={12} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}
