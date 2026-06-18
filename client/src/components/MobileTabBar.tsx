import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

const tabs = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/guides', label: 'Guides', icon: '📖' },
  { path: '/qa', label: 'Q&A', icon: '💬' },
]

const adminTab = { path: '/admin', label: 'Admin', icon: '🛡️' }

export function MobileTabBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  let visibleTabs = user ? tabs : tabs.filter((tab) => tab.path !== '/qa')
  if (user?.role === 'admin') {
    visibleTabs = [...visibleTabs.slice(0, 1), adminTab, ...visibleTabs.slice(1)]
  }

  return (
    <div className="mobile-tab-bar">
      {visibleTabs.map((tab) => {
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
        className={`mobile-tab-item${location.pathname === '/profile' || location.pathname === '/settings' || location.pathname === '/login' || location.pathname === '/signup' ? ' active' : ''}`}
        onClick={() => {
          if (!user) {
            navigate('/login')
          } else {
            navigate(user.role === 'admin' ? '/settings' : '/profile')
          }
        }}
      >
        <span className="tab-icon">{user ? '👤' : '🔑'}</span>
        <span>{user ? 'Profile' : 'Sign In'}</span>
      </button>
    </div>
  )
}
