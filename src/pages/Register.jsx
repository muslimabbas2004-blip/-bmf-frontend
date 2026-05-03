import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import { registerParticipant } from '@/services/api'
import { validateField, validateForm, INITIAL_FORM_STATE } from '@/utils/validation'
import { useToast } from '@/components/ui/Toast'

const ease = [0.22, 1, 0.36, 1]

const EXPERIENCE_OPTIONS = [
  { value: 'none', label: 'No experience — complete beginner' },
  { value: 'basic', label: 'Basic — I\'ve used Excel / Google Sheets' },
  { value: 'intermediate', label: 'Intermediate — I\'ve used Power BI, Tableau, or SQL' },
  { value: 'advanced', label: 'Advanced — I code in Python / R for analysis' },
]

export default function Register() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const { addToast } = useToast()

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Live validation if field already touched
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: error || undefined }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const error = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: error || undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Mark all as touched
    const allTouched = Object.keys(INITIAL_FORM_STATE).reduce((a, k) => ({ ...a, [k]: true }), {})
    setTouched(allTouched)

    const { isValid, errors: validationErrors } = validateForm(formData)
    if (!isValid) {
      setErrors(validationErrors)
      addToast({ type: 'error', title: 'Form incomplete', message: 'Please fix the errors before submitting.' })
      return
    }

    setIsLoading(true)
    try {
      // ── API call — will connect to Antigravity backend ──
      const result = await registerParticipant(formData)
      if (result.success) {
        setIsSuccess(true)
        addToast({
          type: 'success',
          title: 'Registration submitted!',
          message: `Your ID: ${result.registrationId}. Check your inbox.`,
          duration: 8000,
        })
      }
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Submission failed',
        message: err.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  // ── Success screen ────────────────────────────────────────────────────────

  if (isSuccess) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <MainLayout>
          <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="glass gradient-border rounded-3xl p-10 max-w-md w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 200 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mx-auto mb-6"
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14L10 19L23 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>

              <h2 className="font-display font-800 text-2xl text-frost-100 mb-3">You're registered!</h2>
              <p className="font-body text-sm text-frost-300/60 leading-relaxed mb-8">
                Thank you for signing up for <strong className="text-frost-100">The BuildUp</strong>.
                We'll review your application and send a confirmation email within 48 hours.
              </p>

              <div className="glass-light rounded-xl p-4 mb-8 text-left space-y-2">
                <Detail label="Event" value="Understanding Data: The BuildUp" />
                <Detail label="Date" value="To be shared via email" />
                <Detail label="Venue" value="To be shared via email" />
                <Detail label="Name" value={formData.fullName} />
              </div>

              <Link to="/" className="btn-primary justify-center w-full">
                Back to Home
              </Link>
            </motion.div>
          </div>
        </MainLayout>
      </motion.div>
    )
  }

  // ── Main form ────────────────────────────────────────────────────────────

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <MainLayout>
        <div className="min-h-screen px-6 pt-28 pb-20">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="mb-10"
            >
              <Link to="/" className="inline-flex items-center gap-2 text-xs font-body text-frost-300/40 hover:text-frost-300/70 transition-colors mb-8">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M11 7H3M3 7L7 3M3 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to event
              </Link>

              <span className="section-tag mb-5 inline-flex">Registration</span>
              <h1 className="font-display font-800 text-3xl md:text-4xl text-frost-100 mb-3">
                Join <span className="gradient-text">The BuildUp</span>
              </h1>
              <p className="font-body text-sm text-frost-300/55 leading-relaxed">
                Fill in your details below. All fields are required. Submissions are reviewed on a rolling basis.
              </p>
            </motion.div>

            {/* Form card */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
              className="glass gradient-border rounded-2xl p-6 md:p-8"
            >
              <form onSubmit={handleSubmit} noValidate>
                {/* Section: Personal */}
                <FormSection label="Personal Information" icon="👤">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field
                      label="Full Name"
                      name="fullName"
                      type="text"
                      placeholder="e.g. Fatima Khan"
                      value={formData.fullName}
                      error={touched.fullName ? errors.fullName : undefined}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <Field
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="you@university.edu.pk"
                      value={formData.email}
                      error={touched.email ? errors.email : undefined}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                  <Field
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    error={touched.phone ? errors.phone : undefined}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </FormSection>

                {/* Section: Academic */}
                <FormSection label="Academic / Professional" icon="🎓">
                  <Field
                    label="University or Organization"
                    name="organization"
                    type="text"
                    placeholder="e.g. IBA Karachi, Engro, etc."
                    value={formData.organization}
                    error={touched.organization ? errors.organization : undefined}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field
                      label="Department / Faculty"
                      name="department"
                      type="text"
                      placeholder="e.g. BBA, Computer Science"
                      value={formData.department}
                      error={touched.department ? errors.department : undefined}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <Field
                      label="Semester / Position"
                      name="semesterOrPosition"
                      type="text"
                      placeholder="e.g. 5th Semester / Analyst"
                      value={formData.semesterOrPosition}
                      error={touched.semesterOrPosition ? errors.semesterOrPosition : undefined}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                </FormSection>

                {/* Section: Experience */}
                <FormSection label="Data Experience" icon="📊">
                  <div>
                    <label className="label">Experience with Data Tools</label>
                    <div className="space-y-2.5">
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <label key={opt.value} className="flex items-start gap-3 cursor-pointer group">
                          <div className="relative mt-0.5">
                            <input
                              type="radio"
                              name="dataExperience"
                              value={opt.value}
                              checked={formData.dataExperience === opt.value}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div
                              className={`w-4 h-4 rounded-full border-2 transition-all duration-200 flex items-center justify-center
                                ${formData.dataExperience === opt.value
                                  ? 'border-azure-500 bg-azure-500/20'
                                  : 'border-frost-300/20 group-hover:border-azure-500/50'
                                }`}
                            >
                              {formData.dataExperience === opt.value && (
                                <div className="w-1.5 h-1.5 rounded-full bg-azure-400" />
                              )}
                            </div>
                          </div>
                          <span className={`font-body text-sm leading-snug transition-colors ${
                            formData.dataExperience === opt.value
                              ? 'text-frost-100'
                              : 'text-frost-300/55 group-hover:text-frost-300/80'
                          }`}>
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                    {touched.dataExperience && errors.dataExperience && (
                      <p className="mt-2 text-xs text-red-400">{errors.dataExperience}</p>
                    )}
                  </div>

                  <div className="mt-4">
                    <label className="label">
                      Motivation Statement
                      <span className="ml-2 font-mono text-[10px] normal-case text-frost-300/30">
                        {formData.motivation.length}/600
                      </span>
                    </label>
                    <textarea
                      name="motivation"
                      rows={4}
                      placeholder="Why do you want to attend The BuildUp? What do you hope to learn or achieve? (30–600 characters)"
                      value={formData.motivation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={600}
                      className={`input-field resize-none ${
                        touched.motivation && errors.motivation ? 'error' : ''
                      }`}
                    />
                    {touched.motivation && errors.motivation && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.motivation}</p>
                    )}
                  </div>
                </FormSection>

                {/* Consent note */}
                <p className="text-xs font-body text-frost-300/35 mb-6 leading-relaxed">
                  By submitting, you agree to allow BMF to contact you regarding this event.
                  Your information will not be shared with third parties.
                </p>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <>
                      <Spinner />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Registration
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Footer note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center text-xs text-frost-300/25 mt-6"
            >
              Questions? Contact us at bmf@university.edu.pk
            </motion.p>
          </div>
        </div>
      </MainLayout>
    </motion.div>
  )
}

// ── Sub-components ─────────────────────────────────────────────────────────

function FormSection({ label, icon, children }) {
  return (
    <div className="mb-7">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-azure-500/10">
        <span className="text-base">{icon}</span>
        <h3 className="font-display font-600 text-xs tracking-widest uppercase text-frost-300/40">
          {label}
        </h3>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  )
}

function Field({ label, name, type, placeholder, value, error, onChange, onBlur }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete="off"
        className={`input-field ${error ? 'error' : ''}`}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-red-400"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-xs font-body text-frost-300/40 shrink-0">{label}</span>
      <span className="text-xs font-body text-frost-100 text-right">{value}</span>
    </div>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
      <path d="M8 2A6 6 0 0 1 14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
