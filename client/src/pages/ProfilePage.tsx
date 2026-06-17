import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { useAuth } from '../components/AuthContext'
import { api } from '../api'

export function ProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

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

  return (
    <div className="page-container">
      <div className="profile-header-section">
        <div className="profile-avatar">
          <span className="avatar-icon">{'👤'}</span>
        </div>
        <div className="profile-name">{user?.name || 'Your Business Journey'}</div>
        <div className="profile-subtitle">
          Track your progress as you learn and grow
          {user?.email && <span style={{ display: 'block', marginTop: 4, fontSize: 13 }}>{user.email}</span>}
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h3>
            <span className="section-icon">{'📖'}</span>
            Your Guides
          </h3>
          {guideItems.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">{'📖'}</span>
              <p>No unlocked guides yet</p>
              <p style={{ fontSize: 12, marginTop: 4 }}>Unlock a guide to see it here</p>
              <button className="btn-auth" style={{ marginTop: 16 }} onClick={() => navigate('/guides')}>
                Browse Guides
              </button>
            </div>
          ) : (
            guideItems.map((guide) => (
              <div key={guide.id} className="unlocked-item" style={{ cursor: 'pointer' }} onClick={() => navigate(`/guide/${guide.id}`)}>
                <span className="check-icon">{'✅'}</span>
                <span>{guide.name}</span>
              </div>
            ))
          )}
        </div>

        <div className="profile-card">
          <h3>
            <span className="section-icon">{'⭐'}</span>
            About BizGuides
          </h3>
          <p className="about-text">
            BizGuides helps Nigerian entrepreneurs start and grow small businesses with easy-to-follow, step-by-step guides. From finding reliable suppliers to calculating profits and scaling up — we provide the roadmap so you can focus on execution.
          </p>
        </div>
      </div>
    </div>
  )
}
