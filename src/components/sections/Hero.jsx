import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ease = [0.22, 1, 0.36, 1]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-5xl mx-auto text-center">
        {/* Event tag */}
        <motion.div {...fadeUp(0.1)} className="flex justify-center mb-8">
          <span className="section-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-azure-400 animate-pulse-slow" />
            Date and venue will be shared with registered participants.
          </span>
        </motion.div>

        {/* Organizer label */}
        <motion.p
          {...fadeUp(0.2)}
          className="font-display font-500 text-xs tracking-[0.3em] uppercase text-frost-300/40 mb-5"
        >
          Business & Management Forum Presents
        </motion.p>

        {/* Main title */}
        <motion.h1
          {...fadeUp(0.3)}
          className="font-display font-800 leading-[1.05] mb-4"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
        >
          <span className="text-frost-100">Understanding</span>
          <br />
          <span className="gradient-text">Data</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div {...fadeUp(0.4)} className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-azure-500/40" />
          <p className="font-mono text-sm text-azure-400 tracking-widest uppercase">The BuildUp</p>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-azure-500/40" />
        </motion.div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.5)}
          className="font-body text-base text-frost-300/65 max-w-2xl mx-auto leading-relaxed mb-6"
        >
          A hands-on training session focused on practical data understanding and analytics
          foundations. Gain the skills to transform raw data into meaningful business insights.
        </motion.p>

        <motion.p
          {...fadeUp(0.55)}
          className="font-body text-sm text-azure-400/90 font-medium tracking-wide mb-10"
        >
          Limited Seats Available. Details shared upon successful registration.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.6)} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to="/register" className="btn-primary">
            Secure Your Spot
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a href="#about" className="btn-outline">
            Explore Event
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          {...fadeUp(0.8)}
          className="grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-800 text-2xl text-frost-100 mb-1">{stat.value}</div>
              <div className="font-body text-xs text-frost-300/40 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-widest uppercase text-frost-300/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-0.5 h-8 rounded-full overflow-hidden bg-navy-800"
        >
          <div className="w-full h-1/2 bg-azure-500/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

const STATS = [
  { value: '80', label: 'Seats' },
  { value: '1 Day', label: 'Intensive' },
  { value: '100%', label: 'Hands-on' },
]
