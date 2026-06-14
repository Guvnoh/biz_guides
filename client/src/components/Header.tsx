import { useLocation, useNavigate } from 'react-router-dom'
import { Icons } from './Icons'
import { useAuth } from './AuthContext'

const navItems = [
  { path: '/', label: 'Home', icon: 'Home' },
  { path: '/guides', label: 'Guides', icon: 'MenuBook' },
  { path: '/qa', label: 'Q&A', icon: 'Forum' },
] as const

export function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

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
          {navItems.map((item) => {
            const active = location.pathname === item.path
            const Icon = Icons[item.icon]
            return (
              <button
                key={item.path}
                className={active ? 'active' : ''}
                onClick={() => navigate(item.path)}
              >
                <Icon />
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
              <button onClick={() => navigate('/profile')}>
                <Icons.Person />
                <span>{user.name}</span>
              </button>
              <button onClick={() => { logout(); navigate('/') }}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                </svg>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button className={location.pathname === '/login' ? 'active' : ''} onClick={() => navigate('/login')}>
              <Icons.Person />
              <span>Sign In</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
