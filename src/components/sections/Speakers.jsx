import { motion } from 'framer-motion'

const SPEAKERS = [
  {
    name: 'Lead Trainer',
    title: 'Lead Trainer',
    org: '',
    bio: 'An experienced professional specializing in data understanding and practical business insights.',
    avatar: 'LT',
    color: 'from-azure-500 to-blue-600',
    topics: [],
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-6 inline-flex">Faculty</span>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-frost-100 mb-4">
            Meet the <span className="gradient-text">Trainers</span>
          </h2>
          <p className="font-body text-base text-frost-300/55 max-w-2xl mx-auto">
            Our trainers and mentors include experienced professionals and practitioners from the fields of business, analytics, management, and data-driven decision making.
          </p>
        </motion.div>

          <div className="grid justify-center gap-5">
            {SPEAKERS.map((speaker, i) => (
              <motion.div
                key={speaker.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              >
                <div className="glass gradient-border rounded-2xl p-6 h-full group hover:bg-azure-500/5 transition-colors duration-300 flex flex-col">
                  {/* Avatar */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${speaker.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                    <span className="font-display font-800 text-lg text-white">{speaker.avatar}</span>
                  </div>

                  {/* Info */}
                  <h3 className="font-display font-700 text-sm text-frost-100 mb-0.5">{speaker.name}</h3>
                  <p className="font-body text-xs text-azure-400 mb-1">{speaker.title}</p>
                  <p className="font-body text-xs text-frost-300/40 mb-3">{speaker.org}</p>

                  <p className="font-body text-xs text-frost-300/55 leading-relaxed mb-4 flex-1">
                    {speaker.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
      </div>
    </section>
  )
}
