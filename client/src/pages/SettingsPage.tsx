import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { api } from '../api'
import { PasswordInput } from '../components/PasswordInput'
import { ConfirmDialog } from '../components/ConfirmDialog'

export function SettingsPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [showLogout, setShowLogout] = useState(false)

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
      <div className="settings-page">
        <div className="profile-header-section">
          <div className="profile-avatar">
            <span className="avatar-icon">⚙️</span>
          </div>
          <div className="profile-name">Settings</div>
          <div className="profile-subtitle">
            Manage your account
            <span>{user?.email}</span>
            {user?.phone && <span>{user.phone}</span>}
          </div>
        </div>

        <div className="settings-card">
          <h3>Account Info</h3>
          {user?.name && (
            <div className="settings-field">
              <div className="settings-field-label">Name</div>
              <div className="settings-field-value">{user.name}</div>
            </div>
          )}
          {user?.email && (
            <div className="settings-field">
              <div className="settings-field-label">Email</div>
              <div className="settings-field-value">{user.email}</div>
            </div>
          )}
          {user?.phone && (
            <div className="settings-field">
              <div className="settings-field-label">Phone</div>
              <div className="settings-field-value">{user.phone}</div>
            </div>
          )}
          <div className="settings-field">
            <div className="settings-field-label">Role</div>
            <div className="settings-field-value">
              <span className={`settings-role-badge ${user?.role === 'admin' ? 'admin' : 'user'}`}>
                {user?.role === 'admin' ? 'Administrator' : 'User'}
              </span>
            </div>
          </div>
          <button
            className="btn-settings-logout"
            onClick={() => setShowLogout(true)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
            </svg>
            Log out
          </button>
        </div>

        {showLogout && (
          <ConfirmDialog
            title="Log out"
            message="Are you sure you want to log out?"
            confirmLabel="Log out"
            onConfirm={() => {
              logout()
              navigate('/')
              setShowLogout(false)
            }}
            onCancel={() => setShowLogout(false)}
          />
        )}

        <div className="settings-card">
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
