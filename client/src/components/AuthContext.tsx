import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { api } from '../api'

export interface User {
  id: string
  phone: string
  email: string
  name: string
  role: string
  hasSeenOnboarding: boolean
  unlockedGuides: string[]
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, phone: string, password: string, otp: string, email?: string) => Promise<void>
  logout: () => void
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

const AuthContext = createContext<AuthContextType | null>(null)

function syncUnlockedGuides(unlockedGuides: string[]) {
  localStorage.setItem('unlockedGuides', JSON.stringify(unlockedGuides))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setLoading(false)
      return
    }
    api.me()
      .then((res) => {
        setUser(res.user)
        syncUnlockedGuides(res.user.unlockedGuides)
      })
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const res = await api.login(email, password)
    localStorage.setItem('token', res.token)
    syncUnlockedGuides(res.user.unlockedGuides)
    setUser(res.user)
  }

  const signup = async (name: string, phone: string, password: string, otp: string, email?: string) => {
    const res = await api.signup(name, phone, password, otp, email)
    localStorage.setItem('token', res.token)
    syncUnlockedGuides(res.user.unlockedGuides)
    setUser(res.user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('unlockedGuides')
    localStorage.removeItem('lastViewedGuide')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
