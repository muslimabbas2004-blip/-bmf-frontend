import { motion } from 'framer-motion'

const HIGHLIGHTS = [
  {
    icon: '📊',
    title: 'Data Fundamentals',
    desc: 'Master the core concepts of data literacy, from types and structures to interpretation frameworks used by real analysts.',
  },
  {
    icon: '🔍',
    title: 'Hands-on Analysis',
    desc: 'Work with real datasets. Learn to clean, explore, and extract insights using practical tools and methodologies.',
  },
  {
    icon: '📈',
    title: 'Analytics Foundations',
    desc: 'Understand descriptive, diagnostic, and predictive analytics. Build intuition that translates raw numbers to decisions.',
  },
  {
    icon: '🤝',
    title: 'Industry Mentors',
    desc: 'Learn directly from practitioners who apply data science in business contexts every day.',
  },
  {
    icon: '🌐',
    title: 'Network & Collaborate',
    desc: 'Connect with peers, mentors, and industry professionals from across Karachi\'s business and tech community.',
  },
]

export default function Highlights() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-6 inline-flex">Event Highlights</span>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-frost-100 mb-4">
            Why Attend{' '}
            <span className="gradient-text">The BuildUp?</span>
          </h2>
          <p className="font-body text-base text-frost-300/55 max-w-xl mx-auto leading-relaxed">
            A carefully designed curriculum that takes you from zero to confident — in data thinking, analytics tools, and business applications.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="flex flex-wrap justify-center gap-5">
          {HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={item.title}
              className="w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] flex flex-col"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            >
              <div className="glass gradient-border rounded-2xl p-6 h-full group hover:bg-azure-500/5 transition-colors duration-300 flex-1">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-display font-700 text-base text-frost-100 mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-frost-300/55 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
