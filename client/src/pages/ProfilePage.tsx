import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { useAuth } from '../components/AuthContext'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { api } from '../api'

export function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showLogout, setShowLogout] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  const [guides, setGuides] = useState<BusinessGuide[]>([])

  useEffect(() => {
    api.getGuides().then(setGuides).catch(() => {})
  }, [])

  const unlockedIds: string[] = user?.unlockedGuides || JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
  const guideItems = guides.filter((g) => unlockedIds.includes(g.id))

  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?'

  const handleLogout = () => {
    setShowLogout(false)
    logout()
    navigate('/')
  }

  return (
    <div className="page-container">
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-info">
            <h1>{user?.name}</h1>
            {user?.email && <span className="profile-email">{user.email}</span>}
            {user?.phone && <span className="profile-phone">{user.phone}</span>}
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-value">{guideItems.length}</span>
            <span className="profile-stat-label">Unlocked Guides</span>
          </div>
        </div>

        <div className="profile-section">
          <h2>Your Guides</h2>
          {guideItems.length === 0 ? (
            <div className="profile-empty">
              <p>No unlocked guides yet</p>
              <button className="btn-primary" style={{ width: 'auto', padding: '0 24px', marginTop: 12 }} onClick={() => navigate('/guides')}>
                Browse Guides
              </button>
            </div>
          ) : (
            <div className="profile-guides">
              {guideItems.map((guide) => (
                <div key={guide.id} className="profile-guide-item" onClick={() => navigate(`/guide/${guide.id}`)}>
                  <span className="profile-guide-name">{guide.name}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="profile-logout" onClick={() => setShowLogout(true)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Log out
        </button>
      </div>

      {showLogout && (
        <ConfirmDialog
          title="Log out"
          message="Are you sure you want to log out?"
          confirmLabel="Log out"
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      )}
    </div>
  )
}
