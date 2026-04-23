import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import Divider from '../components/Divider'
import { personalInfo } from '../data'

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const ResumeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/>
  </svg>
)

export default function Contact() {
  const [ref, inView] = useInView()
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // ── Wire this to your actual form endpoint (Formspree, EmailJS, etc.) ──
    // Example with Formspree:
    // const formData = new FormData(e.target)
    // await fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: formData })

    await new Promise((r) => setTimeout(r, 1500)) // Simulated delay
    setStatus('sent')
    e.target.reset()
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-3xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[0.6rem] tracking-[0.35em] uppercase text-cyan mb-3">IV. Dispatch</p>
        <h2
          className="font-playfair text-parchment leading-[1.1] mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
        >
          Send a<br /><em>Communiqué</em>
        </h2>
        <Divider label="Open for Correspondence" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative mt-8 p-8 md:p-12"
        style={{
          border: '1px solid var(--gold-dark)',
          background: 'linear-gradient(135deg, rgba(30,20,10,0.8), rgba(13,13,21,0.9))',
        }}
      >
        {/* Frame label */}
        <span
          className="absolute -top-2.5 left-8 px-3 text-[0.55rem] tracking-[0.35em] uppercase text-gold"
          style={{ background: 'var(--bg-dark)' }}
        >
          DISPATCH
        </span>

        {/* Telegram header */}
        <div className="flex justify-between items-start pb-6 mb-8 border-b border-dashed border-gold/30">
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-parchment/40">
            TO:
            <strong className="block text-gold font-normal text-[0.8rem] tracking-[0.05em] mt-1">
              Swastik Raj, AI Researcher
            </strong>
          </div>
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-parchment/40 text-right">
            VIA:
            <strong className="block text-gold font-normal text-[0.8rem] tracking-[0.05em] mt-1">
              Digital Dispatch
            </strong>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[0.55rem] tracking-[0.25em] uppercase text-gold-dark">Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Lord / Lady / Dr. ..."
                required
                className="bg-black/30 border border-gold/20 text-parchment font-mono text-sm px-4 py-3 outline-none focus:border-cyan-dim transition-colors placeholder:text-parchment/20 w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[0.55rem] tracking-[0.25em] uppercase text-gold-dark">Your Address (Email)</label>
              <input
                type="email"
                name="email"
                placeholder="you@domain.com"
                required
                className="bg-black/30 border border-gold/20 text-parchment font-mono text-sm px-4 py-3 outline-none focus:border-cyan-dim transition-colors placeholder:text-parchment/20 w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 mb-5">
            <label className="text-[0.55rem] tracking-[0.25em] uppercase text-gold-dark">Subject of Inquiry</label>
            <input
              type="text"
              name="subject"
              placeholder="Research Collaboration · Opportunity · Greeting"
              required
              className="bg-black/30 border border-gold/20 text-parchment font-mono text-sm px-4 py-3 outline-none focus:border-cyan-dim transition-colors placeholder:text-parchment/20 w-full"
            />
          </div>

          <div className="flex flex-col gap-1.5 mb-8">
            <label className="text-[0.55rem] tracking-[0.25em] uppercase text-gold-dark">The Message</label>
            <textarea
              name="message"
              rows={5}
              placeholder="State your purpose with all the eloquence you command..."
              required
              className="bg-black/30 border border-gold/20 text-parchment font-mono text-sm px-4 py-3 outline-none focus:border-cyan-dim transition-colors placeholder:text-parchment/20 w-full resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status !== 'idle'}
            className={`w-full py-4 font-mono text-[0.7rem] tracking-[0.2em] uppercase transition-all duration-300 ${
              status === 'sent'
                ? 'border border-cyan text-cyan'
                : 'border border-gold text-gold hover:border-cyan-dim hover:text-gold-light'
            }`}
          >
            {status === 'idle' && '✦ Transmit Dispatch ✦'}
            {status === 'sending' && '· · · Transmitting · · ·'}
            {status === 'sent' && '✦ Dispatch Transmitted ✦'}
          </button>
        </form>

        {/* Social links */}
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href={personalInfo.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-gold/30 text-parchment/60 text-[0.65rem] tracking-[0.15em] hover:border-cyan hover:text-cyan transition-all duration-300"
          >
            <GitHubIcon /> GitHub
          </a>
          <a
            href={personalInfo.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-gold/30 text-parchment/60 text-[0.65rem] tracking-[0.15em] hover:border-cyan hover:text-cyan transition-all duration-300"
          >
            <LinkedInIcon /> LinkedIn
          </a>
          <a
            href={personalInfo.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-gold/30 text-parchment/60 text-[0.65rem] tracking-[0.15em] hover:border-cyan hover:text-cyan transition-all duration-300"
          >
            <ResumeIcon /> Résumé
          </a>
        </div>
      </motion.div>
    </section>
  )
}
