import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-azure-500/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display font-800 text-lg tracking-widest text-azure-400 uppercase mb-1">BMF</div>
            <div className="font-body text-xs text-frost-300/40 tracking-wide mb-4">Business & Management Forum</div>
            <p className="text-sm text-frost-300/50 leading-relaxed max-w-xs">
              Empowering the next generation of data-driven business leaders.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="font-display font-600 text-xs tracking-widest uppercase text-frost-300/40 mb-4">Event</div>
            <ul className="space-y-2.5">
              {['About', 'Schedule', 'Speakers', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-sm text-frost-300/60 hover:text-frost-100 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-display font-600 text-xs tracking-widest uppercase text-frost-300/40 mb-4">Contact</div>
            <ul className="space-y-2.5 text-sm text-frost-300/60">
              <li>bmf@university.edu.pk</li>
              <li>IBA City Campus, Karachi</li>
              <li>June 14, 2025</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-azure-500/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-frost-300/30 font-body">
            © 2025 Business & Management Forum. All rights reserved.
          </p>
          <p className="text-xs text-frost-300/30 font-body">
            Powered by{' '}
            <span className="text-azure-400/60">Antigravity</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
