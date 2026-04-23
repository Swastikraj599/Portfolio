import { motion } from 'framer-motion'
import { personalInfo } from '../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-burgundy/10 blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-navy/20 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-cyan/10 to-transparent" />
      </div>

      {/* Scanning line */}
      <div className="glitch-scan absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-15 pointer-events-none" />

      {/* Corner ornaments */}
      {[
        'top-[18%] left-[5%] border-t-2 border-l-2',
        'top-[18%] right-[5%] border-t-2 border-r-2',
        'bottom-[14%] left-[5%] border-b-2 border-l-2',
        'bottom-[14%] right-[5%] border-b-2 border-r-2',
      ].map((cls, i) => (
        <div
          key={i}
          className={`absolute w-14 h-14 border-gold/40 ${cls} hidden md:block`}
        />
      ))}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants}>
          <div className="inline-block border border-gold px-6 py-1.5 mb-8 text-[0.6rem] tracking-[0.35em] uppercase text-gold">
            <span className="mr-2 text-[0.5rem]">✦</span>
            AI Researcher · Engineer · Scholar
            <span className="ml-2 text-[0.5rem]">✦</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={itemVariants} className="font-playfair leading-[0.9] mb-2">
          <span
            className="block text-parchment glow-gold"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 9rem)', fontWeight: 900 }}
          >
            Swastik
          </span>
          <span
            className="block italic"
            style={{
              fontSize: 'clamp(3.5rem, 11vw, 9rem)',
              fontWeight: 900,
              color: 'transparent',
              WebkitTextStroke: '1px var(--gold)',
            }}
          >
            Raj
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-mono text-cyan glow-cyan mt-6 mb-2 tracking-[0.12em]"
          style={{ fontSize: 'clamp(0.7rem, 2vw, 1rem)', fontWeight: 300 }}
        >
          <span className="opacity-50">// </span>
          {personalInfo.subtitle}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="font-cormorant italic text-parchment/60 mb-10"
          style={{ fontSize: 'clamp(1rem, 3vw, 1.4rem)' }}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA */}
        <motion.div variants={itemVariants} className="flex gap-4 flex-wrap justify-center">
          <a href="#projects" className="group relative overflow-hidden border border-gold px-8 py-4 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-gold transition-colors duration-400 hover:border-cyan hover:text-gold-light">
            <span className="absolute inset-0 bg-gradient-to-r from-burgundy-dark to-navy transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <span className="relative z-10">✦ Explore the Archives ✦</span>
          </a>
          <a href="#contact" className="group relative overflow-hidden border border-gold/30 px-8 py-4 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-silver/60 hover:text-silver hover:border-gold/60 transition-all duration-300">
            <span className="relative z-10">Dispatch a Message</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.55rem] tracking-[0.3em] uppercase text-gold/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/30 to-transparent" />
      </motion.div>
    </section>
  )
}
