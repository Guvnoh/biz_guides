import { useState } from 'react'
import { useAuth } from '../components/AuthContext'
import { api } from '../api'
import { PasswordInput } from '../components/PasswordInput'

export function SettingsPage() {
  const { user } = useAuth()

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
          <span className="avatar-icon">{'\u2699\u{FE0F}'}</span>
        </div>
        <div className="profile-name">Settings</div>
        <div className="profile-subtitle">
          Manage your account
          {user?.email && <span style={{ display: 'block', marginTop: 4, fontSize: 13 }}>{user.email}</span>}
          {user?.phone && <span style={{ display: 'block', fontSize: 13 }}>{user.phone}</span>}
        </div>
      </div>

      <div style={{ maxWidth: 520, margin: '0 auto', paddingBottom: 64 }}>
        <div className="profile-card" style={{ marginBottom: 24 }}>
          <h3>Account Info</h3>
          {user?.name && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--light-text)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>Name</div>
              <div style={{ fontSize: 15, color: 'var(--dark-text)' }}>{user.name}</div>
            </div>
          )}
          {user?.email && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--light-text)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>Email</div>
              <div style={{ fontSize: 15, color: 'var(--dark-text)' }}>{user.email}</div>
            </div>
          )}
          {user?.phone && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--light-text)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>Phone</div>
              <div style={{ fontSize: 15, color: 'var(--dark-text)' }}>{user.phone}</div>
            </div>
          )}
          <div>
            <div style={{ fontSize: 12, color: 'var(--light-text)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>Role</div>
            <div style={{ fontSize: 15, color: 'var(--dark-text)' }}>{user?.role === 'admin' ? 'Administrator' : 'User'}</div>
          </div>
        </div>

        <div className="password-section" style={{ maxWidth: 520 }}>
          <h3>Change Password</h3>
          {passwordMsg && (
            <div className={passwordMsg.type === 'success' ? 'success-msg' : 'error-msg'}>
              {passwordMsg.text}
            </div>
          )}
          <form onSubmit={handleChangePassword}>
            <PasswordInput
              label="Current Password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
            <PasswordInput
              label="New Password"
              placeholder="At least 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
            />
            <PasswordInput
              label="Confirm New Password"
              placeholder="Type new password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button className="btn-settings" type="submit" disabled={savingPassword}>
              {savingPassword ? 'Saving...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
