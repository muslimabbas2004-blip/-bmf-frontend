import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQS = [
  {
    q: 'Who is this event for?',
    a: 'The BuildUp is designed for undergraduate and postgraduate students, as well as early-career professionals who want to develop a strong foundation in data literacy and analytics. No prior coding or statistics experience required.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'The event is free to attend for all registered participants. Seats are limited to 80 attendees, so early registration is strongly encouraged.',
  },
  {
    q: 'What should I bring?',
    a: 'Bring your laptop (any OS), a charger, and your curiosity. We\'ll provide all datasets, tools access (browser-based), stationery, and refreshments throughout the day.',
  },
  {
    q: 'Do I need data or coding experience?',
    a: 'Not at all. The curriculum is designed to start from scratch. Participants with some Excel or spreadsheet experience will have an advantage, but it is not required.',
  },
  {
    q: 'Can I register as a team?',
    a: 'Individual registration is required, but you\'re welcome to come with friends. The group challenge portion of the day will form teams on the spot for fairness.',
  },
  {
    q: 'How do I get to the venue?',
    a: 'The exact venue details, including transportation and parking information, will be shared privately via email with all registered participants.',
  },
  {
    q: 'When will I know if I\'m selected?',
    a: 'Registrations will be reviewed within 48 hours of submission. You\'ll receive a confirmation email with all event details upon selection.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-azure-500/10 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-display font-600 text-sm text-frost-100 group-hover:text-azure-400 transition-colors leading-snug">
          {q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 w-6 h-6 rounded-full border border-azure-500/30 flex items-center justify-center text-azure-400"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-frost-300/60 leading-relaxed pb-5">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-24 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-6 inline-flex">FAQ</span>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-frost-100 mb-4">
            Got <span className="gradient-text">Questions?</span>
          </h2>
          <p className="font-body text-base text-frost-300/55">
            Everything you need to know before you register.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass gradient-border rounded-2xl px-6 md:px-8"
        >
          {FAQS.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
