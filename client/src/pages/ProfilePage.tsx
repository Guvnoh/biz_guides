import { useState } from 'react'
import { getGuideById, guides } from '../data/guides'
import { Icons } from '../components/Icons'
import { useAuth } from '../components/AuthContext'
import { api } from '../api'

export function ProfilePage() {
  const { user, logout } = useAuth()
  const unlockedGuides: string[] = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
  const isAdmin = user?.role === 'admin'

  const allGuides = isAdmin ? guides : unlockedGuides.map((id) => getGuideById(id)).filter(Boolean)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [savingPassword, setSavingPassword] = useState(false)

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordMsg(null)
    if (newPassword.length < 6) {
      setPasswordMsg({ type: 'error', text: 'New password must be at least 6 characters' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'Passwords do not match' })
      return
    }
    setSavingPassword(true)
    try {
      await api.changePassword(currentPassword, newPassword)
      setPasswordMsg({ type: 'success', text: 'Password changed successfully' })
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setPasswordMsg({ type: 'error', text: msg.error || 'Failed to change password' })
      } catch {
        setPasswordMsg({ type: 'error', text: 'Failed to change password' })
      }
    } finally {
      setSavingPassword(false)
    }
  }

  return (
    <div className="page-container">
      <div className="profile-header-section">
        <div className="profile-avatar">
          <Icons.Person />
        </div>
        <div className="profile-name">{user?.name || 'Your Business Journey'}</div>
        <div className="profile-subtitle">
          {isAdmin ? 'Administrator' : 'Track your progress as you learn and grow'}
          {user?.email && <span style={{ display: 'block', marginTop: 4, fontSize: 13 }}>{user.email}</span>}
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h3>
            <Icons.MenuBook style={{ width: 18, height: 18, marginRight: 8, verticalAlign: 'middle' }} />
            {isAdmin ? 'All Guides' : 'Your Guides'}
          </h3>
          {allGuides.length === 0 ? (
            <div className="empty-state">
              <Icons.Lock />
              <p>No unlocked guides yet</p>
              <p style={{ fontSize: 12, marginTop: 4 }}>Unlock a guide to see it here</p>
            </div>
          ) : (
            allGuides.map((guide) => guide && (
              <div key={guide.id} className="unlocked-item">
                <Icons.CheckCircle />
                <span>{guide.name}</span>
              </div>
            ))
          )}
        </div>

        <div className="profile-card">
          <h3>
            <Icons.Star style={{ width: 18, height: 18, marginRight: 8, verticalAlign: 'middle' }} />
            About BizGuides
          </h3>
          <p className="about-text">
            BizGuides helps Nigerian entrepreneurs start and grow small businesses with easy-to-follow, step-by-step guides. From finding reliable suppliers to calculating profits and scaling up — we provide the roadmap so you can focus on execution.
          </p>
        </div>
      </div>

      {user && (
        <div className="password-section" style={{ maxWidth: 520 }}>
          <h3>Change Password</h3>
          {passwordMsg && (
            <div className={passwordMsg.type === 'success' ? 'success-msg' : 'error-msg'}>
              {passwordMsg.text}
            </div>
          )}
          <form onSubmit={handleChangePassword}>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="At least 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                placeholder="Type new password again"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button className="btn-settings" type="submit" disabled={savingPassword}>
              {savingPassword ? 'Saving...' : 'Change Password'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
