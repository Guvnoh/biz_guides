import { BusinessGuide, QaItem } from './data/guides'

interface AuthUser {
  id: string
  email: string
  name: string
  role: string
  hasSeenOnboarding: boolean
}

const BASE = '/api'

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
  unlockGuide: (id: string, paymentInfo: { email: string; reference: string }) =>
    fetchJSON<{ success: boolean }>(`/guides/${id}/unlock`, {
      method: 'POST',
      body: JSON.stringify(paymentInfo),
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
  signup: (email: string, password: string, name: string) =>
    fetchJSON<{ token: string; user: AuthUser }>(
      '/auth/signup', { method: 'POST', body: JSON.stringify({ email, password, name }) },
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
