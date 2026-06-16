import { BusinessGuide, QaItem } from './data/guides'

interface AuthUser {
  id: string
  phone: string
  email: string
  name: string
  role: string
  hasSeenOnboarding: boolean
  unlockedGuides: string[]
}

const raw = import.meta.env.VITE_API_URL
const BASE = raw
  ? `${raw.startsWith('http') ? '' : 'https://'}${raw.replace(/\/+$/, '')}/api`
  : '/api'

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token')
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

async function fetchJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders(), ...init?.headers },
    ...init,
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(body || res.statusText)
  }
  return res.json()
}

export const api = {
  // Guides
  getGuides: () => fetchJSON<BusinessGuide[]>('/guides'),
  getGuide: (id: string) => fetchJSON<BusinessGuide>(`/guides/${id}`),
  getGuideAdmin: (id: string) => fetchJSON<BusinessGuide>(`/guides/admin/${id}`),
  unlockGuide: (id: string, reference: string) =>
    fetchJSON<{ success: boolean; unlockedGuides: string[] }>(`/guides/${id}/unlock`, {
      method: 'POST',
      body: JSON.stringify({ reference }),
    }),
  rateGuide: (id: string, rating: number) =>
    fetchJSON<{ success: boolean }>(`/guides/${id}/rate`, {
      method: 'POST',
      body: JSON.stringify({ rating }),
    }),
  createGuide: (guide: Partial<BusinessGuide>) =>
    fetchJSON<BusinessGuide>('/guides', { method: 'POST', body: JSON.stringify(guide) }),
  updateGuide: (id: string, guide: Partial<BusinessGuide>) =>
    fetchJSON<BusinessGuide>(`/guides/${id}`, { method: 'PUT', body: JSON.stringify(guide) }),
  deleteGuide: (id: string) =>
    fetchJSON<{ success: boolean }>(`/guides/${id}`, { method: 'DELETE' }),

  // QA
  getQaItems: () => fetchJSON<QaItem[]>('/qa'),
  postQuestion: (question: string, userName: string) =>
    fetchJSON<QaItem>('/qa', {
      method: 'POST',
      body: JSON.stringify({ question, userName }),
    }),
  postReply: (qaId: string, reply: string, userName: string) =>
    fetchJSON<{ success: boolean }>(`/qa/${qaId}/reply`, {
      method: 'POST',
      body: JSON.stringify({ reply, userName }),
    }),

  // Auth
  sendOtp: (phone: string) =>
    fetchJSON<{ success: boolean; message: string }>(
      '/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone }) },
    ),
  signup: (name: string, phone: string, password: string, otp: string, email?: string) =>
    fetchJSON<{ token: string; user: AuthUser }>(
      '/auth/signup', { method: 'POST', body: JSON.stringify({ name, phone, password, otp, email }) },
    ),
  login: (email: string, password: string) =>
    fetchJSON<{ token: string; user: AuthUser }>(
      '/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) },
    ),
  me: () =>
    fetchJSON<{ user: AuthUser }>('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    fetchJSON<{ success: boolean }>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
  completeOnboarding: (selectedIds: string[]) =>
    fetchJSON<{ success: boolean; awardedGuide: string; awardedGuideName: string }>('/auth/onboard', {
      method: 'POST',
      body: JSON.stringify({ selectedIds }),
    }),
}
