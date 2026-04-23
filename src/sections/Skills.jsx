import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import Divider from '../components/Divider'
import { skillCategories } from '../data'

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden text-center p-6 cursor-default transition-all duration-350"
      style={{
        background: hovered
          ? 'linear-gradient(135deg, rgba(107,31,42,0.3), rgba(26,39,68,0.3))'
          : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hovered ? 'var(--cyan-dim)' : 'rgba(201,168,76,0.25)'}`,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* Glow on hover */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-10 rounded-full transition-all duration-350 pointer-events-none"
        style={{
          background: 'var(--cyan)',
          filter: 'blur(20px)',
          opacity: hovered ? 0.35 : 0,
        }}
      />

      <span className="block text-3xl mb-3 relative z-10">{skill.icon}</span>
      <div
        className="text-[0.75rem] font-medium tracking-[0.1em] relative z-10 transition-colors duration-350"
        style={{ color: hovered ? 'var(--cyan)' : 'var(--silver)' }}
      >
        {skill.name}
      </div>
      <div className="text-[0.55rem] tracking-[0.2em] uppercase text-gold-dark mt-1 relative z-10">
        {skill.category}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-6xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[0.6rem] tracking-[0.35em] uppercase text-cyan mb-3">II. The Arsenal</p>
        <h2
          className="font-playfair text-parchment leading-[1.1] mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
        >
          Tools of the<br /><em>Grand Craft</em>
        </h2>
        <Divider label="Technologies & Disciplines" />
      </motion.div>

      {inView &&
        skillCategories.map((cat) => (
          <div key={cat.label}>
            <div className="flex items-center gap-4 text-[0.6rem] tracking-[0.35em] uppercase text-gold mt-10 mb-4">
              {cat.label}
              <div className="flex-1 h-px bg-gradient-to-r from-gold-dark to-transparent" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {cat.skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>
        ))}
    </section>
  )
}
