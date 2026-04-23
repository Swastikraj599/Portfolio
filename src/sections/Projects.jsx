import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import Divider from '../components/Divider'
import { projects } from '../data'

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer group"
      style={{
        border: '1px solid rgba(201,168,76,0.3)',
        background: 'linear-gradient(145deg, rgba(18,12,8,0.9), rgba(13,13,21,0.95))',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Base content */}
      <div
        className="p-8 transition-opacity duration-400"
        style={{ opacity: hovered ? 0.1 : 1 }}
      >
        <div
          className="inline-block border-2 border-burgundy-light px-2 py-0.5 mb-5 text-[0.55rem] tracking-[0.25em] uppercase text-burgundy-light"
          style={{ transform: 'rotate(-1deg)' }}
        >
          {project.stamp}
        </div>

        <h3 className="font-playfair text-parchment text-lg font-bold leading-[1.3] mb-4">
          {project.title}
        </h3>

        <p className="font-cormorant text-parchment/60 text-base leading-[1.7] mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[0.55rem] tracking-[0.15em] uppercase text-cyan-dim"
              style={{
                background: 'rgba(0,229,255,0.08)',
                border: '1px solid rgba(0,229,255,0.2)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay — holographic reveal */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 flex flex-col justify-center p-8"
            style={{
              background: 'linear-gradient(135deg, rgba(26,39,68,0.97), rgba(107,31,42,0.93))',
              borderColor: 'var(--cyan-dim)',
            }}
          >
            <div className="text-[0.65rem] tracking-[0.2em] uppercase text-cyan mb-4 font-mono">
              <span className="opacity-60">{'> '}</span>
              {project.id.toUpperCase()} · Research Dispatch
            </div>

            {/* Holographic line */}
            <div
              className="w-full h-px mb-4 holo-line"
              style={{ background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)' }}
            />

            <p className="font-cormorant text-parchment/85 text-base leading-[1.7] mb-6">
              {project.overlayDetails}
            </p>

            <div className="flex gap-3 flex-wrap">
              {project.links.paper && (
                <a
                  href={project.links.paper}
                  className="px-5 py-2 border border-gold text-gold text-[0.6rem] tracking-[0.2em] uppercase font-mono transition-all duration-300 hover:bg-gold hover:text-ink"
                  onClick={(e) => e.stopPropagation()}
                >
                  Paper
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  className="px-5 py-2 border border-gold text-gold text-[0.6rem] tracking-[0.2em] uppercase font-mono transition-all duration-300 hover:bg-gold hover:text-ink"
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  className="px-5 py-2 border border-cyan-dim text-cyan-dim text-[0.6rem] tracking-[0.2em] uppercase font-mono transition-all duration-300 hover:bg-cyan-dim hover:text-ink"
                  onClick={(e) => e.stopPropagation()}
                >
                  Demo
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-6xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[0.6rem] tracking-[0.35em] uppercase text-cyan mb-3">III. Chronicles &amp; Research</p>
        <h2
          className="font-playfair text-parchment leading-[1.1] mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
        >
          Dispatches from<br /><em>The Frontier</em>
        </h2>
        <Divider label="Published Works & Active Campaigns" />
      </motion.div>

      {inView && (
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}

          {/* Placeholder card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: projects.length * 0.15 }}
            className="relative p-8 flex flex-col items-center justify-center text-center min-h-[280px]"
            style={{
              border: '1px dashed rgba(201,168,76,0.2)',
              background: 'rgba(255,255,255,0.01)',
            }}
          >
            <div className="text-4xl mb-4 opacity-20 font-playfair text-gold">✦</div>
            <p className="text-[0.6rem] tracking-[0.3em] uppercase text-gold-dark">Next Chronicle</p>
            <p className="font-cormorant text-parchment/30 mt-2 text-sm">The archive awaits your next conquest</p>
          </motion.div>
        </div>
      )}
    </section>
  )
}
