import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { fetchResponses, deleteRegistration, ENDPOINTS } from '@/services/api'
import { useToast } from '@/components/ui/Toast'
import { Link, useNavigate } from 'react-router-dom'

const ease = [0.22, 1, 0.36, 1]

export default function AdminDashboard() {
  const [registrations, setRegistrations] = useState([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const { addToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const data = await fetchResponses()
      // API returns { data: [...] }
      setRegistrations(data.data || [])
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Error fetching data',
        message: err.message || 'Failed to load registrations.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Filter registrations by search term
  const filteredData = registrations.filter((r) => {
    const term = search.toLowerCase()
    return (
      (r.full_name || '').toLowerCase().includes(term) ||
      (r.email || '').toLowerCase().includes(term) ||
      (r.university || '').toLowerCase().includes(term)
    )
  })

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this registration?")) return

    try {
      await deleteRegistration(id)
      setRegistrations(prev => prev.filter(r => r.id !== id))
      addToast({
        type: 'success',
        title: 'Deleted',
        message: 'Registration deleted successfully.',
      })
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Error deleting',
        message: err.message || 'Failed to delete registration.',
      })
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuth')
    addToast({ type: 'success', title: 'Logged Out', message: 'You have been safely logged out.' })
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex font-body">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <Link to="/" className="text-xl font-display font-800 text-white tracking-wide flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-azure-400 to-indigo-500 flex items-center justify-center text-xs">
              BMF
            </div>
            Admin
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-azure-500/10 text-azure-400 font-medium">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Registrations
          </div>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Event
          </Link>
          <button onClick={handleLogout} className="w-full mt-2 flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors text-left">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0A0F1C]">
        {/* Header */}
        <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 shrink-0 glass z-10">
          <div>
            <h1 className="text-2xl font-display font-700 text-white">Event Registrations</h1>
            <p className="text-xs text-slate-400 mt-1">Manage attendees for The BuildUp</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={ENDPOINTS.EXPORT_EXCEL}
              className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2"
              download
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Excel
            </a>
          </div>
        </header>

        {/* Content Scrollable */}
        <div className="flex-1 overflow-auto p-8 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Stats row */}
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="glass-light border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-slate-400 mb-2">Total Registrations</h3>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-display font-800 text-white">
                    {isLoading ? '-' : registrations.length}
                  </span>
                  <span className="text-xs text-emerald-400 font-medium bg-emerald-400/10 px-2 py-0.5 rounded-full">
                    Live
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Toolbar */}
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.1 }}
              className="flex items-center justify-between"
            >
              <div className="relative w-full max-w-sm">
                <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by name, email or university..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-azure-500 focus:ring-1 focus:ring-azure-500 transition-all placeholder:text-slate-500"
                />
              </div>
              <button onClick={loadData} className="p-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700" title="Refresh">
                <svg className={`w-5 h-5 ${isLoading ? 'animate-spin text-azure-400' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </motion.div>

            {/* Table */}
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.2 }}
              className="glass border border-slate-800 rounded-2xl overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="text-xs uppercase bg-slate-900/80 border-b border-slate-800 text-slate-400">
                    <tr>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Name & Email</th>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Phone</th>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider">University / Org</th>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Dept & Semester</th>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider">Date</th>
                      <th scope="col" className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {isLoading ? (
                      [...Array(5)].map((_, i) => (
                        <tr key={i} className="animate-pulse bg-slate-800/20">
                          <td className="px-6 py-4"><div className="h-4 bg-slate-700 rounded w-3/4 mb-2"></div><div className="h-3 bg-slate-800 rounded w-1/2"></div></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-700 rounded w-24"></div></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-700 rounded w-32"></div></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-700 rounded w-24 mb-2"></div><div className="h-3 bg-slate-800 rounded w-20"></div></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-700 rounded w-24"></div></td>
                          <td className="px-6 py-4"></td>
                        </tr>
                      ))
                    ) : filteredData.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                          No registrations found.
                        </td>
                      </tr>
                    ) : (
                      filteredData.map((reg) => (
                        <tr key={reg.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-white">{reg.full_name}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{reg.email}</div>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs">{reg.phone}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">
                              {reg.university}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm">{reg.department}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{reg.semester}</div>
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                            {new Date(reg.registered_at).toLocaleDateString(undefined, { 
                              year: 'numeric', month: 'short', day: 'numeric',
                              hour: '2-digit', minute: '2-digit'
                            })}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDelete(reg.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                              title="Delete Registration"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  )
}
