import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

const tabs = [
  { path: '/', label: 'Home', icon: '\u{1F3E0}' },
  { path: '/guides', label: 'Guides', icon: '\u{1F4D6}' },
  { path: '/qa', label: 'Q&A', icon: '\u{1F4AC}' },
]

export function MobileTabBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div className="mobile-tab-bar">
      {tabs.map((tab) => {
        const active = location.pathname === tab.path
        return (
          <button
            key={tab.path}
            className={`mobile-tab-item${active ? ' active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        )
      })}
      <button
        className={`mobile-tab-item${location.pathname === '/profile' || location.pathname === '/settings' ? ' active' : ''}`}
        onClick={() => navigate(user?.role === 'admin' ? '/settings' : '/profile')}
      >
        <span className="tab-icon">{user ? '\u{1F464}' : '\u{1F511}'}</span>
        <span>{user ? 'Profile' : 'Sign In'}</span>
      </button>
    </div>
  )
}
