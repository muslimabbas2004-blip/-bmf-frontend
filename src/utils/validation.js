/**
 * Form validation utilities
 * Validation-ready structure for registration form
 */

export const VALIDATION_RULES = {
  fullName: {
    required: true,
    minLength: 3,
    maxLength: 80,
    pattern: /^[a-zA-Z\s'-]+$/,
    message: 'Please enter your full name (letters only, 3–80 chars)',
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address',
  },
  phone: {
    required: true,
    pattern: /^[+]?[\d\s\-().]{10,15}$/,
    message: 'Please enter a valid phone number (10–15 digits)',
  },
  organization: {
    required: true,
    minLength: 2,
    maxLength: 120,
    message: 'Please enter your university or organization',
  },
  department: {
    required: true,
    minLength: 2,
    maxLength: 80,
    message: 'Please enter your department',
  },
  semesterOrPosition: {
    required: true,
    minLength: 1,
    maxLength: 60,
    message: 'Please enter your semester or position',
  },
  dataExperience: {
    required: true,
    message: 'Please select your experience level',
  },
  motivation: {
    required: true,
    minLength: 30,
    maxLength: 600,
    message: 'Please write at least 30 characters explaining your motivation',
  },
}

/**
 * Validate a single field
 * @param {string} name - Field name
 * @param {string} value - Field value
 * @returns {string|null} Error message or null
 */
export function validateField(name, value) {
  const rule = VALIDATION_RULES[name]
  if (!rule) return null

  const trimmed = typeof value === 'string' ? value.trim() : value

  if (rule.required && !trimmed) return `This field is required`
  if (!trimmed) return null

  if (rule.minLength && trimmed.length < rule.minLength)
    return rule.message || `Minimum ${rule.minLength} characters required`

  if (rule.maxLength && trimmed.length > rule.maxLength)
    return rule.message || `Maximum ${rule.maxLength} characters allowed`

  if (rule.pattern && !rule.pattern.test(trimmed)) return rule.message

  return null
}

/**
 * Validate entire form object
 * @param {Object} formData
 * @returns {{ isValid: boolean, errors: Object }}
 */
export function validateForm(formData) {
  const errors = {}

  Object.keys(VALIDATION_RULES).forEach((field) => {
    const error = validateField(field, formData[field] || '')
    if (error) errors[field] = error
  })

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Initial form state
 */
export const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  department: '',
  semesterOrPosition: '',
  dataExperience: '',
  motivation: '',
}
