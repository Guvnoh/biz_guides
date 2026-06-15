import { getGuideById } from '../data/guides'
import { useAuth } from '../components/AuthContext'

export function ProfilePage() {
  const { user } = useAuth()
  const unlockedGuides: string[] = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
  const guideItems = unlockedGuides.map((id) => getGuideById(id)).filter(Boolean)

  return (
    <div className="page-container">
      <div className="profile-header-section">
        <div className="profile-avatar">
          <span className="avatar-icon">{'\u{1F464}'}</span>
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
            <span className="section-icon">{'\u{1F4D6}'}</span>
            Your Guides
          </h3>
          {guideItems.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">{'\u{1F512}'}</span>
              <p>No unlocked guides yet</p>
              <p style={{ fontSize: 12, marginTop: 4 }}>Unlock a guide to see it here</p>
            </div>
          ) : (
            guideItems.map((guide) => guide && (
              <div key={guide.id} className="unlocked-item">
                <span className="check-icon">{'\u2705'}</span>
                <span>{guide.name}</span>
              </div>
            ))
          )}
        </div>

        <div className="profile-card">
          <h3>
            <span className="section-icon">{'\u2B50'}</span>
            About BizGuides
          </h3>
          <p className="about-text">
            BizGuides helps Nigerian entrepreneurs start and grow small businesses with easy-to-follow, step-by-step guides. From finding reliable suppliers to calculating profits and scaling up \u2014 we provide the roadmap so you can focus on execution.
          </p>
        </div>
      </div>
    </div>
  )
}
