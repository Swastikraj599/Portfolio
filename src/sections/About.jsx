import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import Divider from '../components/Divider'
import { personalInfo } from '../data'

export default function About() {
  const [ref, inView] = useInView()

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
    }),
  }

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-6xl mx-auto" ref={ref}>
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 items-center">

        {/* Portrait */}
        <motion.div
          custom={0}
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative"
        >
          <div className="relative p-6 max-w-sm mx-auto md:mx-0">
            {/* Outer gold border */}
            <div className="absolute inset-0 border border-gold-dark/60" />
            {/* Inner cyan shadow frame */}
            <div className="absolute top-3 left-3 right-[-12px] bottom-[-12px] border border-cyan/20" />

            {/* Portrait placeholder — replace with <img> when you have a photo */}
            <div
              className="w-full aspect-[3/4] flex items-center justify-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, var(--burgundy-dark) 0%, var(--navy) 60%, var(--forest) 100%)',
              }}
            >
              {personalInfo.portrait ? (
                <img
                  src={personalInfo.portrait}
                  alt="Swastik Raj"
                  className="w-full h-full object-cover"
                  style={{ filter: 'sepia(0.2) contrast(1.1)' }}
                />
              ) : (
                <span
                  className="font-playfair font-bold relative z-10"
                  style={{ fontSize: '5rem', color: 'rgba(201,168,76,0.3)', letterSpacing: '-0.05em' }}
                >
                  SR
                </span>
              )}
              {/* Crosshatch overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(-45deg, transparent 0px, transparent 3px, rgba(201,168,76,0.03) 3px, rgba(201,168,76,0.03) 4px)',
                }}
              />
            </div>

            <p className="text-center mt-4 text-[0.6rem] tracking-[0.3em] uppercase text-gold-dark">
              ✦ Swastik Raj · Scholar &amp; Engineer ✦
            </p>
          </div>
        </motion.div>

        {/* Bio text */}
        <div>
          <motion.p
            custom={1}
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-[0.6rem] tracking-[0.35em] uppercase text-cyan mb-3"
          >
            I. Chronicle
          </motion.p>

          <motion.h2
            custom={2}
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-playfair text-parchment leading-[1.1] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
          >
            The Architect<br />
            <em>Behind the Machine</em>
          </motion.h2>

          <motion.div custom={3} variants={variants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <Divider label="Est. MMXXIV" />
          </motion.div>

          {personalInfo.bio.map((paragraph, i) => (
            <motion.p
              key={i}
              custom={4 + i}
              variants={variants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-cormorant text-lg text-parchment/80 leading-[1.8] mb-4"
              dangerouslySetInnerHTML={{
                __html: paragraph
                  .replace(/medical imaging/gi, '<strong class="text-cyan">medical imaging</strong>')
                  .replace(/Deep Learning, Explainable AI, and Computer Vision/gi,
                    '<strong class="text-gold">Deep Learning, Explainable AI, and Computer Vision</strong>'),
              }}
            />
          ))}

          {/* Stats */}
          <motion.div
            custom={7}
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex gap-8 mt-8 pt-8 border-t border-gold/20"
          >
            {personalInfo.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="block font-playfair text-3xl font-bold text-gold">{stat.value}</span>
                <span className="block text-[0.6rem] tracking-[0.2em] uppercase text-parchment/40 mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
