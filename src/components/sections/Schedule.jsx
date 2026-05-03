import { motion } from 'framer-motion'

const ICONS = {
  Onboarding: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
  ),
  Introduction: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Workshop: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Refreshment: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Practical: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Followup: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
}

const SCHEDULE = [
  { label: 'Onboarding', type: 'logistics', icon: ICONS.Onboarding },
  { label: 'Introduction', type: 'keynote', icon: ICONS.Introduction },
  { label: 'Main Workshop', type: 'workshop', icon: ICONS.Workshop },
  { label: 'Refreshment', type: 'break', icon: ICONS.Refreshment },
  { label: 'On hand Practical', type: 'workshop', icon: ICONS.Practical },
  { label: 'Followup', type: 'panel', icon: ICONS.Followup },
]

const TYPE_COLORS = {
  keynote: 'bg-azure-500/20 text-azure-400 border-azure-500/30',
  workshop: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  panel: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  break: 'bg-green-500/15 text-green-400 border-green-500/25',
  logistics: 'bg-frost-300/10 text-frost-300/60 border-frost-300/20',
}



export default function Schedule() {
  return (
    <section id="schedule" className="py-24 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="font-display font-800 text-3xl md:text-4xl text-frost-100 mb-2">Event Agenda</h2>
              <p className="font-body text-sm text-frost-300/50">Date and venue will be shared with registered participants.</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-8 max-w-2xl mx-auto pl-2">
          {/* Vertical line */}
          <div className="absolute left-[2.25rem] top-6 bottom-6 w-px bg-gradient-to-b from-azure-500/30 via-azure-500/10 to-transparent" />

          <div className="space-y-6">
            {SCHEDULE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
                className="flex items-center gap-6 group"
              >
                {/* Icon Circle */}
                <div className="relative shrink-0 flex flex-col items-center z-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center glass ${TYPE_COLORS[item.type]} border group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {item.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 glass gradient-border rounded-xl p-5 group-hover:bg-azure-500/5 transition-colors duration-200">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display font-600 text-lg text-frost-100">{item.label}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
