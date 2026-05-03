/**
 * API Service Layer — Business & Management Forum
 * Prepared for Antigravity backend integration.
 * All methods are async/await ready and API-agnostic.
 */

// ─── Endpoint Constants ────────────────────────────────────────────────────

// Default to local backend, can be overridden by VITE_API_BASE_URL on Render
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

export const ENDPOINTS = {
  REGISTER: `${BASE_URL}/register`,
  RESPONSES: `${BASE_URL}/responses`,
  EXPORT_EXCEL: `${BASE_URL}/export/excel`,
  REGISTRATION: (id) => `${BASE_URL}/registration/${id}`,
}

// ─── Event API ────────────────────────────────────────────────────────────

/**
 * Register a participant for The BuildUp event.
 */
export async function registerParticipant(formData) {
  // Map frontend fields to FastAPI backend fields
  const payload = {
    full_name: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    university: formData.organization,
    department: formData.department,
    semester: formData.semesterOrPosition,
    experience: formData.dataExperience,
    motivation: formData.motivation
  }

  const response = await fetch(ENDPOINTS.REGISTER, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`
    try {
      const errorData = await response.json()
      errorMessage = errorData.detail || errorMessage
    } catch (e) {
      // Ignore
    }
    throw new Error(errorMessage)
  }

  return {
    success: true,
    registrationId: `BMF-${Math.floor(1000 + Math.random() * 9000)}`,
    message: 'Registration successful! Check your email for confirmation.',
  }
}

/**
 * Fetch all registrations from FastAPI
 */
export async function fetchResponses() {
  const response = await fetch(ENDPOINTS.RESPONSES)
  if (!response.ok) throw new Error('Failed to fetch responses')
  return response.json()
}

/**
 * Delete a registration from FastAPI
 */
export async function deleteRegistration(id) {
  const response = await fetch(ENDPOINTS.REGISTRATION(id), {
    method: 'DELETE',
  })
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`
    try {
      const errorData = await response.json()
      errorMessage = errorData.detail || errorMessage
    } catch (e) {
      // ignore
    }
    throw new Error(errorMessage)
  }
  return response.json()
}

/**
 * Placeholder methods for future features
 */
export async function fetchEventDetails() {
  return {
    title: 'Understanding Data: The BuildUp',
    date: 'June 14, 2025',
    venue: 'IBA City Campus, Karachi',
    capacity: 80,
    registeredCount: 47,
  }
}

export async function fetchSpeakers() { return [] }
export async function fetchSchedule() { return [] }
