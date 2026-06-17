import { useLocation, useNavigate } from 'react-router-dom'
import { useRef, useEffect } from 'react'
import { useAuth } from './AuthContext'

const navIcons: Record<string, string> = {
  '/': '🏠',
  '/guides': '📖',
  '/qa': '💬',
}

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/guides', label: 'Guides' },
  { path: '/qa', label: 'Q&A' },
] as const

export function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const textRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const posRef = useRef(0)
  const dirRef = useRef(-1)
  const pausedRef = useRef(false)
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const frameRef = useRef(0)

  const visibleNavItems = user ? navItems : navItems.filter((item) => item.path !== '/qa')

  useEffect(() => {
    if (user || !textRef.current || !barRef.current) return
    const text = textRef.current
    const bar = barRef.current
    posRef.current = bar.clientWidth
    dirRef.current = -1
    pausedRef.current = false
    text.style.transform = `translateX(${posRef.current}px)`

    const step = () => {
      if (!pausedRef.current) {
        posRef.current += dirRef.current * 0.8
        const textWidth = text.scrollWidth
        const barWidth = bar.clientWidth
        if (dirRef.current === -1 && posRef.current <= 0) {
          posRef.current = 0
          dirRef.current = 1
          pausedRef.current = true
          pauseTimerRef.current = setTimeout(() => { pausedRef.current = false }, 1000)
        } else if (dirRef.current === 1 && posRef.current + textWidth >= barWidth) {
          posRef.current = barWidth - textWidth
          dirRef.current = -1
          pausedRef.current = true
          pauseTimerRef.current = setTimeout(() => { pausedRef.current = false }, 1000)
        }
        text.style.transform = `translateX(${posRef.current}px)`
      }
      frameRef.current = requestAnimationFrame(step)
    }
    frameRef.current = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frameRef.current)
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current)
    }
  }, [user])

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-logo" onClick={() => navigate('/')}>
          <div className="logo-icon">B</div>
          <div>
            <div className="logo-text">BizGuides</div>
            <div className="logo-tagline">Start Small. Win Big.</div>
          </div>
        </div>
        <nav className="header-nav">
          {visibleNavItems.map((item) => {
            const active = location.pathname === item.path
            return (
              <button
                key={item.path}
                className={active ? 'active' : ''}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{navIcons[item.path]}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
          {user?.role === 'admin' && (
            <button
              className={location.pathname === '/admin' ? 'active' : ''}
              onClick={() => navigate('/admin')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
              </svg>
              <span>Admin</span>
            </button>
          )}
          <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 4px' }} />
          {user ? (
            <>
              <button onClick={() => navigate(user.role === 'admin' ? '/settings' : '/profile')}>
                <span className="nav-icon">{user.role === 'admin' ? '⚙️' : '👤'}</span>
                <span>{user.role === 'admin' ? 'Settings' : user.name}</span>
              </button>
            </>
          ) : (
            <button className={`btn-signin${location.pathname === '/login' ? ' active' : ''}`} onClick={() => navigate('/login')}>
              <span className="nav-icon">{'👤'}</span>
              <span>Sign In</span>
            </button>
          )}
        </nav>
      </div>

      {!user && (
        <div className="announcement-bar" ref={barRef} onClick={() => navigate('/signup')}>
          <div className="announcement-text" ref={textRef}>
            Sign up today to win a free guide!
          </div>
        </div>
      )}
    </header>
  )
}
