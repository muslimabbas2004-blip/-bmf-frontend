import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-800 to-navy-900" />
          <div className="absolute inset-0 opacity-30"
            style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(14,165,233,0.3) 0%, transparent 70%)' }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(rgba(56,189,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
          <div className="absolute inset-0 border border-azure-500/20 rounded-3xl pointer-events-none" />

          {/* Content */}
          <div className="relative px-8 md:px-16 py-16 text-center">
            <span className="section-tag mb-6 inline-flex">Limited Seats Available</span>

            <h2 className="font-display font-800 text-3xl md:text-5xl text-frost-100 mb-4 leading-tight">
              Ready to{' '}
              <span className="gradient-text">Level Up</span>
              <br />
              Your Data Skills?
            </h2>

            <p className="font-body text-base text-frost-300/60 max-w-lg mx-auto mb-10 leading-relaxed">
              Join 80 ambitious students and professionals for a day of hands-on learning,
              expert mentorship, and meaningful connections.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-base py-4 px-8">
                Register Now — It's Free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <p className="font-body text-xs text-frost-300/40 uppercase tracking-widest mt-6">
              Details shared upon registration · No experience required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
