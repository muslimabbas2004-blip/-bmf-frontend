import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import { useToast } from '@/components/ui/Toast'

const ease = [0.22, 1, 0.36, 1]

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { addToast } = useToast()

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate network delay for premium feel
    await new Promise((res) => setTimeout(res, 800))

    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdminAuth', 'true')
      addToast({ type: 'success', title: 'Login Successful', message: 'Welcome back to the dashboard.' })
      navigate('/admin')
    } else {
      addToast({ type: 'error', title: 'Login Failed', message: 'Invalid username or password.' })
    }
    
    setIsLoading(false)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="glass gradient-border rounded-3xl p-10 max-w-sm w-full"
          >
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-azure-400 to-indigo-500 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="font-display font-800 text-2xl text-frost-100 mb-2">Admin Access</h2>
              <p className="font-body text-sm text-frost-300/60">
                Please sign in to manage event registrations.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="label">Username</label>
                <input
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="label">Password</label>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full justify-center py-3.5 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link to="/" className="text-xs font-body text-frost-300/40 hover:text-frost-300/70 transition-colors">
                ← Return to Event Page
              </Link>
            </div>
          </motion.div>
        </div>
      </MainLayout>
    </motion.div>
  )
}
