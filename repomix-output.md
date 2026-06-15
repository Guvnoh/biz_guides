This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
.gitignore
client/index.html
client/package.json
client/src/api.ts
client/src/App.tsx
client/src/components/AuthContext.tsx
client/src/components/BusinessSelectDialog.tsx
client/src/components/ConfirmDialog.tsx
client/src/components/Header.tsx
client/src/components/MobileTabBar.tsx
client/src/components/PasswordInput.tsx
client/src/components/PaymentDialog.tsx
client/src/components/ScrollToTop.tsx
client/src/components/Toast.tsx
client/src/components/VideoPlayer.tsx
client/src/data/guides.ts
client/src/index.css
client/src/main.tsx
client/src/pages/AdminPage.tsx
client/src/pages/GuideDetailPage.tsx
client/src/pages/GuideEditPage.tsx
client/src/pages/GuidesPage.tsx
client/src/pages/HomePage.tsx
client/src/pages/LoginPage.tsx
client/src/pages/ProfilePage.tsx
client/src/pages/QAPage.tsx
client/src/pages/SettingsPage.tsx
client/src/pages/SignupPage.tsx
client/src/theme/colors.ts
client/src/utils/images.ts
client/src/vite-env.d.ts
client/tsconfig.json
client/vite.config.ts
package.json
public/vite.svg
server/package.json
server/src/index.ts
server/src/middleware.ts
server/src/models/Guide.ts
server/src/models/QaItem.ts
server/src/models/User.ts
server/src/routes/auth.ts
server/src/routes/guides.ts
server/src/routes/qa.ts
server/src/seed.ts
server/tsconfig.json
```

# Files

## File: client/src/pages/GuideEditPage.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import { BusinessGuide, ContentBlock } from '../data/guides'
import { useAuth } from '../components/AuthContext'

interface GuideForm {
  id: string
  name: string
  imageUrl: string
  minCapital: string
  price: number
  videoUrl: string
  freeContent: ContentBlock[]
  fullContent: ContentBlock[]
}

const emptyForm: GuideForm = {
  id: '', name: '', imageUrl: '', minCapital: '',
  price: 1000, videoUrl: '', freeContent: [], fullContent: [],
}

function ContentEditor({
  blocks,
  onChange,
}: {
  blocks: ContentBlock[]
  onChange: (blocks: ContentBlock[]) => void
}) {
  const updateBlock = (i: number, partial: Partial<ContentBlock>) => {
    const next = [...blocks]
    next[i] = { ...next[i], ...partial }
    onChange(next)
  }

  const removeBlock = (i: number) => {
    onChange(blocks.filter((_, j) => j !== i))
  }

  return (
    <div className="content-editor">
      {blocks.map((block, i) => (
        <div key={i} className="content-editor-row">
          <select
            value={block.type}
            onChange={(e) => updateBlock(i, { type: e.target.value as 'text' | 'image' | 'video' })}
          >
            <option value="text">Text</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
          {block.type === 'text' ? (
            <textarea
              placeholder="Write your content here..."
              rows={4}
              value={block.value}
              onChange={(e) => updateBlock(i, { value: e.target.value })}
            />
          ) : block.type === 'image' ? (
            <div className="content-image-input">
              <input
                placeholder="https://images.unsplash.com/..."
                value={block.value}
                onChange={(e) => updateBlock(i, { value: e.target.value })}
              />
              {block.value && (
                <img
                  src={block.value}
                  alt="preview"
                  onError={(e) => { (e.target as HTMLImageElement).style.border = '2px solid #e53935' }}
                />
              )}
            </div>
          ) : (
            <div className="content-image-input">
              <input
                placeholder="YouTube video ID (e.g. fQTDw8UpQq4)"
                value={block.value}
                onChange={(e) => updateBlock(i, { value: e.target.value })}
              />
              {block.value && (
                <div className="video-preview">
                  <iframe
                    src={`https://www.youtube.com/embed/${block.value}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Video preview"
                  />
                </div>
              )}
            </div>
          )}
          <button
            className="btn-remove-block"
            onClick={() => removeBlock(i)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
      ))}
      <div className="content-editor-actions">
        <button
          className="btn-add-block"
          onClick={() => onChange([...blocks, { type: 'text', value: '' }])}
        >
          <span className="btn-icon-img">{'➕'}</span>
          Add Text
        </button>
        <button
          className="btn-add-block"
          onClick={() => onChange([...blocks, { type: 'image', value: '' }])}
        >
          <span className="btn-icon-img">{'➕'}</span>
          Add Image
        </button>
        <button
          className="btn-add-block"
          onClick={() => onChange([...blocks, { type: 'video', value: '' }])}
        >
          <span className="btn-icon-img">{'➕'}</span>
          Add Video
        </button>
      </div>
    </div>
  )
}

export function GuideEditPage() {
  const { guideId } = useParams<{ guideId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isNew = guideId === 'new'

  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(!isNew)
  const [form, setForm] = useState<GuideForm>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isNew) return
    if (!guideId) return
    setLoading(true)
    api.getGuideAdmin(guideId)
      .then((guide) => {
        setForm({
          id: guide.id,
          name: guide.name,
          imageUrl: guide.imageUrl || '',
          minCapital: guide.minCapital,
          price: Math.round(guide.price / 100),
          videoUrl: guide.videoUrl,
          freeContent: guide.freeContent || [],
          fullContent: guide.fullContent || [],
        })
      })
      .catch(() => setError('Failed to load guide'))
      .finally(() => setLoading(false))
  }, [guideId, isNew])

  const handleSave = async () => {
    setSaving(true)
    setError(null)
    try {
      const payload: Record<string, unknown> = {
        name: form.name,
        imageUrl: form.imageUrl,
        minCapital: form.minCapital,
        price: form.price * 100,
        videoUrl: form.videoUrl,
        freeContent: form.freeContent.filter((b) => b.value.trim()),
        fullContent: form.fullContent.filter((b) => b.value.trim()),
      }
      if (isNew) {
        await api.createGuide({ id: form.id, ...payload })
      } else {
        await api.updateGuide(guideId!, payload)
      }
      navigate('/admin')
    } catch {
      setError('Failed to save guide')
    } finally {
      setSaving(false)
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="page-container" style={{ padding: '64px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, marginBottom: 8 }}>Access Denied</h1>
        <p style={{ color: 'var(--light-text)' }}>You need admin access to view this page.</p>
      </div>
    )
  }

  if (!isNew && loading) {
    return (
      <div className="page-container" style={{ padding: '64px 24px', textAlign: 'center', color: 'var(--light-text)' }}>
        Loading guide...
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-container" style={{ padding: '64px 24px' }}>
        <button className="back-link" onClick={() => navigate('/admin')}>
          <span className="back-arrow">{'←'}</span>
          Back to admin
        </button>
        <h1 style={{ marginTop: 16 }}>{error}</h1>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="edit-guide-page">
        <div className="admin-header">
          <button className="back-link" onClick={() => navigate('/admin')}>
            <span className="back-arrow">{'←'}</span>
            Back
          </button>
          <h1>{isNew ? 'New Guide' : `Edit: ${form.name}`}</h1>
        </div>

        <div className="admin-form">

          <div className="form-section">
            <div className="form-section-header">Basic Information</div>

            {isNew && (
              <div className="form-group">
                <label>ID (unique, no spaces)</label>
                <input
                  placeholder="e.g. my-business"
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                />
              </div>
            )}

            <div className="form-group">
              <label>Name</label>
              <input
                placeholder="Business name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                placeholder="https://images.unsplash.com/..."
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
                  alt="preview"
                  className="image-preview"
                  onError={(e) => { (e.target as HTMLImageElement).style.border = '2px solid #e53935' }}
                />
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Min Capital required</label>
                <input
                  placeholder="e.g. ₦100k"
                  value={form.minCapital}
                  onChange={(e) => setForm({ ...form, minCapital: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Guide Price (in naira)</label>
                <input
                  type="number"
                  min={0}
                  placeholder="e.g. 1000"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-header">Media</div>

            <div className="form-group">
              <label>YouTube Video ID</label>
              <input
                placeholder="e.g. fQTDw8UpQq4"
                value={form.videoUrl}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-header">Free Content</div>
            <div className="form-section-desc">Visible to everyone before unlocking.</div>
            <ContentEditor
              blocks={form.freeContent}
              onChange={(blocks) => setForm({ ...form, freeContent: blocks })}
            />
          </div>

          <div className="form-section">
            <div className="form-section-header">Full Content</div>
            <div className="form-section-desc">Visible only after users unlock the guide.</div>
            <ContentEditor
              blocks={form.fullContent}
              onChange={(blocks) => setForm({ ...form, fullContent: blocks })}
            />
          </div>

        </div>

        <div className="dialog-actions" style={{ marginTop: 32, paddingBottom: 64 }}>
          <button className="btn-cancel" onClick={() => navigate('/admin')}>Cancel</button>
          <button className="btn-auth" style={{ width: 'auto', padding: '0 24px', height: 40 }} disabled={saving} onClick={handleSave}>
            {saving ? 'Saving...' : isNew ? 'Create' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  )
}
```

## File: client/src/utils/images.ts
```typescript
const PLACEHOLDER_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#e0e0e0"/>
    <text x="400" y="280" font-family="Inter,Arial,sans-serif" font-size="24" fill="#999" text-anchor="middle">Image not available</text>
    <text x="400" y="320" font-family="Inter,Arial,sans-serif" font-size="14" fill="#bbb" text-anchor="middle">BizGuides</text>
  </svg>`
)

export const FALLBACK_IMAGE = `data:image/svg+xml;charset=utf-8,${PLACEHOLDER_SVG}`

export function onImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget
  if (img.src !== FALLBACK_IMAGE) {
    img.src = FALLBACK_IMAGE
  }
}
```

## File: client/package.json
```json
{
  "name": "biz-guides-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.4.0"
  }
}
```

## File: client/src/components/ConfirmDialog.tsx
```typescript
interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="dialog-overlay" onClick={onCancel}>
      <div className="dialog confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p className="confirm-message">{message}</p>
        <div className="dialog-actions">
          <button className="btn-cancel" onClick={onCancel}>{cancelLabel}</button>
          <button className="btn-auth" style={{ width: 'auto', padding: '0 24px', height: 40 }} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
```

## File: client/src/components/MobileTabBar.tsx
```typescript
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

const tabs = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/guides', label: 'Guides', icon: '📖' },
  { path: '/qa', label: 'Q&A', icon: '💬' },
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
        <span className="tab-icon">{user ? '👤' : '🔑'}</span>
        <span>{user ? 'Profile' : 'Sign In'}</span>
      </button>
    </div>
  )
}
```

## File: client/src/components/PasswordInput.tsx
```typescript
import { useState, InputHTMLAttributes } from 'react'

interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function PasswordInput({ label, id, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="password-wrapper">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          {...props}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? '👁‍🗨' : '👁'}
        </button>
      </div>
    </div>
  )
}
```

## File: client/src/components/ScrollToTop.tsx
```typescript
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
```

## File: client/src/components/Toast.tsx
```typescript
import { useState } from 'react'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

let toastId = 0
let addToastFn: (msg: string, type: Toast['type']) => void = () => {}

export function toast(message: string, type: Toast['type'] = 'info') {
  addToastFn(message, type)
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  addToastFn = (message, type) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }

  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'} {t.message}
        </div>
      ))}
    </div>
  )
}
```

## File: client/src/main.tsx
```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## File: client/src/pages/SettingsPage.tsx
```typescript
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
      <div className="profile-header-section">
        <div className="profile-avatar">
          <span className="avatar-icon">{'⚙️'}</span>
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
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--light-text)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>Role</div>
            <div style={{ fontSize: 15, color: 'var(--dark-text)' }}>{user?.role === 'admin' ? 'Administrator' : 'User'}</div>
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
```

## File: client/src/theme/colors.ts
```typescript
export const colors = {
  gold: '#FFD700',
  goldLight: '#FFF3CD',
  goldDark: '#B8960C',
  nigerianGreen: '#008751',
  nigerianGreenDark: '#006437',
  darkText: '#1A1A1A',
  mediumText: '#4A4A4A',
  lightText: '#8A8A8A',
  cardBackground: '#FFFFFF',
  screenBackground: '#FAFAFA',
  surfaceLight: '#F5F5F5',
} as const
```

## File: client/src/vite-env.d.ts
```typescript
/// <reference types="vite/client" />
```

## File: client/tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

## File: client/vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
```

## File: package.json
```json
{
  "name": "biz-guides",
  "private": true,
  "scripts": {
    "dev:client": "npm run dev --prefix client",
    "dev:server": "npm run dev --prefix server",
    "dev": "concurrently \"npm run dev:server\" \"npm run dev:client\"",
    "build:client": "npm run build --prefix client",
    "build:server": "npm run build --prefix server",
    "seed": "npm run seed --prefix server"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

## File: public/vite.svg
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFD700"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
```

## File: server/src/middleware.ts
```typescript
import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'bizguides-jwt-secret-dev'

export interface AuthPayload {
  userId: string
  email: string
  role: 'user' | 'admin'
  name: string
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Not authenticated' })
    return
  }
  try {
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  requireAuth(req, res, () => {
    if (req.user?.role !== 'admin') {
      res.status(403).json({ error: 'Admin access required' })
      return
    }
    next()
  })
}
```

## File: server/src/models/QaItem.ts
```typescript
import mongoose, { Schema, Document } from 'mongoose'

export interface IQaItem extends Document {
  qaId: string
  userName: string
  question: string
  replies: string[]
}

const QaItemSchema = new Schema<IQaItem>({
  qaId: { type: String, required: true, unique: true },
  userName: { type: String, required: true },
  question: { type: String, required: true },
  replies: { type: [String], default: [] },
})

export const QaItem = mongoose.model<IQaItem>('QaItem', QaItemSchema)
```

## File: server/tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

## File: .gitignore
```
node_modules/
dist/
.idea/
*.tsbuildinfo
.env
```

## File: client/index.html
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Biz Guides - Start Small. Win Big.</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## File: client/src/pages/AdminPage.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { BusinessGuide } from '../data/guides'
import { useAuth } from '../components/AuthContext'
import { ConfirmDialog } from '../components/ConfirmDialog'

export function AdminPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const loadGuides = async () => {
    try { setGuides(await api.getGuides()) } catch { }
  }

  useEffect(() => { loadGuides() }, [])

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await api.deleteGuide(deleteTarget)
      setDeleteTarget(null)
      await loadGuides()
    } catch { }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="page-container" style={{ padding: '64px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, marginBottom: 8 }}>Access Denied</h1>
        <p style={{ color: 'var(--light-text)' }}>You need admin access to view this page.</p>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="admin-page">
        <div className="admin-header">
          <h1>Manage Guides</h1>
          <button className="btn-add" onClick={() => navigate('/admin/guide/new')}>
            <span className="btn-icon-img">{'➕'}</span>
            New Guide
          </button>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Capital</th>
              <th>Price</th>
              <th>Content</th>
              <th style={{ width: 80 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {guides.map((g) => (
              <tr key={g.id}>
                <td>
                  <img
                    src={g.imageUrl}
                    alt={g.name}
                    style={{ width: 48, height: 36, borderRadius: 4, objectFit: 'cover', background: 'var(--surface-light)' }}
                  />
                </td>
                <td style={{ fontWeight: 600 }}>{g.name}</td>
                <td>{g.minCapital}</td>
                <td>₦{(g.price / 100).toLocaleString()}</td>
                <td>{g.freeContent?.length ? `${g.freeContent.length} free` : '—'}{g.fullContent?.length ? ` + ${g.fullContent.length} paid` : ''}</td>
                <td>
                  <div className="actions">
                    <button className="btn-icon edit" onClick={() => navigate(`/admin/guide/${g.id}`)} title="Edit">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                      </svg>
                    </button>
                    <button className="btn-icon delete" onClick={() => setDeleteTarget(g.id)} title="Delete">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title="Delete Guide"
          message="Are you sure you want to delete this guide permanently? This action cannot be undone."
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}
```

## File: client/src/pages/QAPage.tsx
```typescript
import { useState, useEffect } from 'react'
import { api } from '../api'
import { QaItem } from '../data/guides'
import { useAuth } from '../components/AuthContext'

export function QAPage() {
  const { user } = useAuth()
  const [items, setItems] = useState<QaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showDialog, setShowDialog] = useState(false)
  const [newQuestion, setNewQuestion] = useState('')
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({})
  const [showReplyFor, setShowReplyFor] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const loadItems = async () => {
    try {
      setItems(await api.getQaItems())
    } catch { } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadItems() }, [])

  const handleSubmitQuestion = async () => {
    if (!newQuestion.trim()) return
    setSubmitting(true)
    setError('')
    try {
      const item = await api.postQuestion(newQuestion.trim(), user?.name || 'Anonymous')
      setItems([item, ...items])
      setNewQuestion('')
      setShowDialog(false)
    } catch {
      setError('Failed to submit question. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSubmitReply = async (itemId: string) => {
    const text = replyTexts[itemId]
    if (!text?.trim()) return
    setSubmitting(true)
    try {
      await api.postReply(itemId, text.trim(), user?.name || 'Anonymous')
      setItems(items.map((item) =>
        item.qaId === itemId
          ? { ...item, replies: [...item.replies, `${user?.name || 'Anonymous'}: ${text.trim()}`] }
          : item
      ))
      setReplyTexts({ ...replyTexts, [itemId]: '' })
      setShowReplyFor(null)
    } catch {
      setError('Failed to submit reply. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="page-container" style={{ padding: '64px 24px', textAlign: 'center', color: 'var(--light-text)' }}>
        Loading questions...
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="qa-page-header">
        <div>
          <h1>Ask Sellers Anything</h1>
          <p>Get answers from real business owners and our community.</p>
        </div>
        <button className="btn-ask" onClick={() => setShowDialog(true)}>
          <span className="btn-icon-img">{'➕'}</span>
          Ask Question
        </button>
      </div>

      {error && (
        <div className="form-error" style={{ marginBottom: 16 }}>{error}</div>
      )}

      <div className="qa-list">
        {items.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--light-text)', padding: '48px 0' }}>
            No questions yet. Be the first to ask!
          </p>
        ) : (
          items.map((item) => (
            <div key={item.qaId} className="qa-card">
              <div className="qa-user">
                <div className="avatar">
                  <span className="avatar-icon">{'👤'}</span>
                </div>
                <span className="user-name">{item.userName}</span>
              </div>
              <div className="qa-question">{item.question}</div>

              {item.replies.map((reply, i) => (
                <div key={i} className="qa-reply">{reply}</div>
              ))}

              {showReplyFor === item.qaId ? (
                <div className="reply-input-area">
                  <textarea
                    placeholder="Write a reply..."
                    value={replyTexts[item.qaId] || ''}
                    onChange={(e) => setReplyTexts({ ...replyTexts, [item.qaId]: e.target.value })}
                    disabled={submitting}
                  />
                  <div className="reply-actions">
                    <button className="btn-cancel" onClick={() => { setShowReplyFor(null); setReplyTexts({ ...replyTexts, [item.qaId]: '' }) }}>
                      Cancel
                    </button>
                    <button
                      className="btn-submit"
                      style={{ width: 'auto', padding: '0 20px', height: 36, marginTop: 0 }}
                      disabled={!replyTexts[item.qaId]?.trim() || submitting}
                      onClick={() => handleSubmitReply(item.qaId)}
                    >
                      Reply
                    </button>
                  </div>
                </div>
              ) : (
                <button className="btn-reply" onClick={() => setShowReplyFor(item.qaId)}>
                  <span className="btn-icon-img">{'↩️'}</span>
                  Reply
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {showDialog && (
        <div className="dialog-overlay" onClick={() => !submitting && setShowDialog(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <h3>Ask a New Question</h3>
            <div style={{ height: 8 }} />
            <div className="form-group">
              <textarea
                placeholder="Type your question here..."
                style={{
                  width: '100%',
                  height: 120,
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 14,
                  resize: 'none',
                  outline: 'none',
                }}
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn-cancel" onClick={() => setShowDialog(false)}>Cancel</button>
              <button
                className="btn-submit"
                style={{ width: 'auto', padding: '0 24px', height: 40, marginTop: 0 }}
                disabled={!newQuestion.trim() || submitting}
                onClick={handleSubmitQuestion}
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
```

## File: server/package.json
```json
{
  "name": "biz-guides-server",
  "private": true,
  "version": "1.0.0",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "seed": "tsx src/seed.ts"
  },
  "dependencies": {
    "bcryptjs": "^3.0.3",
    "cors": "^2.8.5",
    "dotenv": "^17.4.2",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^8.5.0"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/node": "^20.14.0",
    "tsx": "^4.16.0",
    "typescript": "^5.5.3"
  }
}
```

## File: server/src/index.ts
```typescript
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import guidesRouter from './routes/guides'
import qaRouter from './routes/qa'
import authRouter from './routes/auth'

const app = express()
const PORT = process.env.PORT || 3001
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bizguides'

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/guides', guidesRouter)
app.use('/api/qa', qaRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

async function start() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

start()
```

## File: server/src/models/Guide.ts
```typescript
import mongoose, { Schema, Document } from 'mongoose'

export interface ContentBlock {
  type: 'text' | 'image' | 'video'
  value: string
}

export interface IGuide extends Document {
  id: string
  name: string
  imageUrl: string
  minCapital: string
  freeContent: ContentBlock[]
  fullContent: ContentBlock[]
  color: string
  videoUrl: string
  ratings: number[]
  price: number
}

const ContentBlockSchema = new Schema<ContentBlock>({
  type: { type: String, enum: ['text', 'image'], required: true },
  value: { type: String, required: true },
}, { _id: false })

const GuideSchema = new Schema<IGuide>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  minCapital: { type: String, required: true },
  freeContent: [ContentBlockSchema],
  fullContent: [ContentBlockSchema],
  color: { type: String, required: true },
  videoUrl: { type: String, default: '' },
  ratings: { type: [Number], default: [] },
  price: { type: Number, required: true },
})

export const Guide = mongoose.model<IGuide>('Guide', GuideSchema)
```

## File: server/src/routes/qa.ts
```typescript
import { Router, Request, Response } from 'express'
import { QaItem } from '../models/QaItem'
import { requireAdmin } from '../middleware'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const items = await QaItem.find().sort({ _id: -1 })
    res.json(items)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch QA items' })
  }
})

router.post('/', async (req: Request, res: Response) => {
  try {
    const { question, userName } = req.body
    if (!question?.trim() || !userName?.trim()) {
      res.status(400).json({ error: 'Question and userName are required' })
      return
    }
    const item = new QaItem({
      qaId: `q${Date.now()}`,
      userName: userName.trim(),
      question: question.trim(),
      replies: [],
    })
    await item.save()
    res.status(201).json(item)
  } catch (err) {
    res.status(500).json({ error: 'Failed to create question' })
  }
})

router.post('/:id/reply', async (req: Request, res: Response) => {
  try {
    const { reply, userName } = req.body
    if (!reply?.trim() || !userName?.trim()) {
      res.status(400).json({ error: 'Reply and userName are required' })
      return
    }
    const item = await QaItem.findOne({ qaId: req.params.id })
    if (!item) {
      res.status(404).json({ error: 'Question not found' })
      return
    }
    item.replies.push(`${userName.trim()}: ${reply.trim()}`)
    await item.save()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit reply' })
  }
})

router.delete('/:qaId', requireAdmin, async (req: Request, res: Response) => {
  try {
    const item = await QaItem.findOne({ qaId: req.params.qaId })
    if (!item) {
      res.status(404).json({ error: 'Question not found' })
      return
    }
    await QaItem.deleteOne({ qaId: req.params.qaId })
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete question' })
  }
})

router.delete('/:qaId/reply/:index', requireAdmin, async (req: Request, res: Response) => {
  try {
    const item = await QaItem.findOne({ qaId: req.params.qaId })
    if (!item) {
      res.status(404).json({ error: 'Question not found' })
      return
    }
    const index = parseInt(req.params.index, 10)
    if (isNaN(index) || index < 0 || index >= item.replies.length) {
      res.status(400).json({ error: 'Invalid reply index' })
      return
    }
    item.replies.splice(index, 1)
    await item.save()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete reply' })
  }
})

export default router
```

## File: server/src/seed.ts
```typescript
import mongoose from 'mongoose'
import { Guide } from './models/Guide'
import { QaItem } from './models/QaItem'
import { User } from './models/User'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bizguides'

const guidesData = [
  {
    id: 'indomie',
    name: 'Indomie Wholesale',
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&h=300&fit=crop',
    minCapital: '₦250k',
    color: '#E53935',
    price: 100000,
    freeContent: [
      { type: 'text', value: 'Indomie instant noodles are one of the fastest-moving consumer goods in Nigeria. With the right approach, you can build a profitable wholesale business supplying retailers, schools, and food vendors across your area.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&h=400&fit=crop' },
      { type: 'text', value: 'The demand is consistent year-round, and the margins are reliable. Whether you are a student looking for side income or an experienced trader expanding your product line, Indomie wholesale offers a solid entry point into the fast-moving consumer goods (FMCG) space.' },
      { type: 'text', value: 'Capital Needed: You need ₦250,000 - ₦500,000 to start. Buy directly from Dufil Prima Foods or major distributors in Lagos. Start with 50-100 cartons. Each carton contains 40 packs of Indomie.' },
      { type: 'text', value: 'Where to Buy: Best places include Idumota Market (Lagos Island), Mile 12 Market, or contact Dufil Prima Foods directly at their Ikeja office. You can also find suppliers on Alibaba.com for bulk pricing if you are buying in very large quantities.' },
      { type: 'text', value: 'Profit Math: Buy a carton (40 packs) at ₦15,200. Sell each pack at ₦420 = ₦16,800 per carton. Profit: ₦1,600 per carton. Sell 50 cartons weekly = ₦80,000 profit per week. At this rate, you recoup your initial investment in 4-6 weeks.' },
    ],
    fullContent: [
      { type: 'text', value: 'You have unlocked the complete Indomie Wholesale masterclass. Below you will find verified supplier contacts, insider negotiation scripts, and everything you need to scale your business.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Full Verified Supplier List with Phone Numbers — We have compiled a list of 15 verified Indomie distributors across Lagos, Ibadan, and Abuja. Each listing includes the supplier\'s name, phone number, minimum order quantity, and current price per carton.' },
      { type: 'text', value: 'WhatsApp Group for Indomie Wholesalers — Join our private WhatsApp group where 200+ Indomie wholesalers share real-time price updates, bulk purchase opportunities, and market intelligence. This group alone has helped members save over ₦50,000 on average in their first month.' },
      { type: 'text', value: 'Negotiation Scripts for Better Prices — We provide word-for-word scripts you can use when negotiating with distributors. These scripts have been tested and proven to help wholesalers secure 5-10% discounts on their first order.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Delivery Logistics Guide — Learn how to arrange cost-effective delivery from your supplier to your storage location. We cover transportation options, estimated costs, and tips for reducing logistics expenses by up to 30%.' },
      { type: 'text', value: 'Sample Agreement Template with Retailers — Use our professionally drafted agreement template when supplying retailers. This agreement protects both parties and ensures timely payments. It has been reviewed by a business lawyer familiar with Nigerian commercial law.' },
    ],
    videoUrl: 'fQTDw8UpQq4',
  },
  {
    id: 'frozen',
    name: 'Frozen Foods',
    imageUrl: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop',
    minCapital: '₦300k',
    color: '#1E88E5',
    freeContent: [
      { type: 'text', value: 'The frozen food business in Nigeria is booming. With increasing urbanization and busy lifestyles, more Nigerians are turning to frozen chicken, fish, and meat for their daily meals. This guide walks you through everything you need to start.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦300,000 - ₦600,000. You need a freezer (₦150k-₦250k) and stock. Chicken, fish, and meat are the fastest-moving items. A chest freezer is recommended for beginners as it is more energy-efficient.' },
      { type: 'text', value: 'Where to Buy: Buy from Lagos State Cold Chain hubs, Oko-Oba Abattoir, or wholesale markets like Mile 12. For chicken, contact Zartech or Amo Farms directly. These suppliers offer the best wholesale prices for bulk purchases.' },
      { type: 'text', value: 'Profit Math: Buy frozen chicken at ₦1,800/kg, sell at ₦2,500/kg. Profit: ₦700/kg. Sell 30kg daily = ₦21,000 daily profit. Add fish and beef for more variety and higher overall margins.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete frozen food business package with detailed supplier information, maintenance guides, and growth strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Top 10 Frozen Food Suppliers in Nigeria — Detailed profiles of the 10 best frozen food suppliers including their product range, pricing, delivery terms, and reliability ratings based on feedback from existing wholesalers.' },
      { type: 'text', value: 'Freezer Maintenance Guide — Proper freezer maintenance can extend the life of your equipment by years. This guide covers daily, weekly, and monthly maintenance routines, energy-saving tips, and troubleshooting common issues.' },
      { type: 'text', value: 'Best-Selling Products by Season — Learn which frozen products sell best during different seasons and holidays. Maximize your profits by stocking the right products at the right time.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Hygiene & NAFDAC Registration Guide — Compliance with NAFDAC regulations is essential for operating legally. This step-by-step guide walks you through the registration process, required documents, and renewal procedures.' },
      { type: 'text', value: 'Customer Retention Strategies — Learn proven strategies for building a loyal customer base, including loyalty programs, referral incentives, and quality assurance practices that keep customers coming back.' },
    ],
    videoUrl: '__JpThrHAug',
    price: 150000,
  },
  {
    id: 'pos',
    name: 'POS Business',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
    minCapital: '₦100k',
    color: '#43A047',
    freeContent: [
      { type: 'text', value: 'POS (Point of Sale) businesses have become one of the most accessible and profitable small businesses in Nigeria. With the right location and strategy, you can earn a steady daily income processing transactions.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦200,000. You need a POS machine (₦35k-₦70k) and float cash (₦50k-₦150k). Register with a bank or FinTech. Many providers offer the machine at a subsidized rate when you sign up.' },
      { type: 'text', value: 'Where to Get POS: Apply with OPay, PalmPay, Moniepoint, or FirstBank. They provide the machine and training. Most require your BVN and business address. The application process typically takes 1-2 weeks.' },
      { type: 'text', value: 'Profit Math: Charge ₦100 per ₦5,000 withdrawal. If 50 people withdraw ₦5,000 daily = ₦5,000 daily. Plus transfer fees, bill payments, and airtime commissions can add another ₦2,000-₦3,000 daily.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete POS business mastery guide with insider tips for maximizing your earnings.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete POS Agent Registration Guide — Step-by-step instructions for registering as a POS agent with OPay, PalmPay, Moniepoint, and FirstBank. Includes required documents, application links, and tips for fast approval.' },
      { type: 'text', value: 'How to Get Higher Transaction Limits — Most agents start with low transaction limits. This guide shows you how to systematically increase your limits to process more transactions and earn higher commissions.' },
      { type: 'text', value: 'Best Locations for POS Business — Location is the most important factor for POS business success. We analyze the best locations across different city types and provide a scoring system to evaluate potential spots.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Troubleshooting Common POS Issues — A comprehensive guide to resolving common POS machine problems including network issues, printing errors, and transaction failures. Minimize downtime and keep your business running smoothly.' },
      { type: 'text', value: 'Daily Record-Keeping Template — Download our professionally designed Excel template for tracking daily transactions, expenses, and profits. Proper record-keeping helps you identify trends and make informed business decisions.' },
    ],
    videoUrl: 'V2pl6gKnxbc',
    price: 80000,
  },
  {
    id: 'purewater',
    name: 'Pure Water',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop',
    minCapital: '₦50k',
    color: '#00ACC1',
    freeContent: [
      { type: 'text', value: 'Pure water (sachet water) production is one of the most accessible manufacturing businesses in Nigeria. With low startup costs and consistent demand, it is an excellent option for first-time business owners.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with just ₦50,000 - ₦150,000. Buy a sealing machine (₦40k), nylon rolls, and water storage drum. Get NAFDAC registration. The equipment is readily available and easy to operate.' },
      { type: 'text', value: 'Where to Buy: Get your sealing machine from Alaba International Market or online on Jumia/Konga. Buy nylon from Lagos Mainland Market. Source clean water from borehole owners in your area.' },
      { type: 'text', value: 'Profit Math: Cost per bag: ₦120 (nylon ₦20, water ₦50, labour ₦30, transport ₦20). Selling price: ₦300 per bag. Profit: ₦180 per bag. Sell 50 bags daily = ₦9,000 profit.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete pure water business package with everything you need to start and scale.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?w=600&h=400&fit=crop' },
      { type: 'text', value: 'NAFDAC Registration Step-by-Step — Complete guide to getting your NAFDAC registration number. Covers the application process, required documents, fees, and timeline. Includes tips for passing the mandatory inspection.' },
      { type: 'text', value: 'Water Treatment & Quality Guide — Learn about water treatment methods, quality testing procedures, and how to ensure your product meets NAFDAC standards. Includes a list of recommended water testing laboratories.' },
      { type: 'text', value: 'Packaging Design Templates — Professional packaging design templates you can customize for your brand. Good packaging helps your product stand out and builds customer trust.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Distribution Channels for Maximum Sales — Learn how to build an effective distribution network. We cover strategies for reaching retailers, schools, churches, and event organizers.' },
      { type: 'text', value: 'Pure Water Business Calculator — An interactive Excel calculator that helps you compute your production costs, break-even point, and projected profits based on your specific inputs.' },
    ],
    videoUrl: 'EYN-JG0uAKE',
    price: 60000,
  },
  {
    id: 'phone',
    name: 'Phone Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop',
    minCapital: '₦50k',
    color: '#7B1FA2',
    freeContent: [
      { type: 'text', value: 'Phone accessories are among the most profitable items you can sell in Nigeria. With low startup capital and high demand, this business offers excellent returns for both small-scale and large-scale traders.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start small with ₦50,000 - ₦200,000. Buy chargers, earphones, screen protectors, phone cases, and power banks. Focus on fast-moving items like iPhone charging cables and universal earphones.' },
      { type: 'text', value: 'Where to Buy: Best sources include Computer Village (Ikeja), Alaba International Market, or import directly from China via Alibaba. Local suppliers give better prices for small quantities, while importing is better for bulk orders.' },
      { type: 'text', value: 'Profit Math: Phone case cost: ₦500, sell at ₦1,500. Charger cost: ₦800, sell at ₦2,000. Screen protector cost: ₦200, sell at ₦800. Average markup is 150-200%, making this one of the most profitable retail businesses.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete phone accessories business blueprint with supplier lists and marketing strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&h=400&fit=crop' },
      { type: 'text', value: 'List of 20 Verified Phone Accessory Suppliers — Comprehensive list of suppliers in Computer Village, Alaba, and online platforms. Each listing includes contact information, product range, and pricing notes.' },
      { type: 'text', value: 'How to Spot Quality Products vs Fake — A practical guide to distinguishing between original and counterfeit products. This knowledge will protect your reputation and reduce customer complaints.' },
      { type: 'text', value: 'Instagram & WhatsApp Marketing Guide — Learn how to market your phone accessories effectively on social media. Includes content ideas, posting schedules, and strategies for converting followers into customers.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Pricing Strategy for Maximum Profit — Detailed pricing strategies for different product categories. Learn how to price competitively while maintaining healthy profit margins.' },
      { type: 'text', value: 'Refund & Exchange Policy Template — A professionally written refund and exchange policy that protects your business while maintaining customer satisfaction. Includes Nigerian consumer law compliance notes.' },
    ],
    videoUrl: 'jqZNBvV883E',
    price: 100000,
  },
  {
    id: 'importation',
    name: 'Mini Importation',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
    minCapital: '₦100k',
    color: '#FF6F00',
    freeContent: [
      { type: 'text', value: 'Mini importation has transformed Nigerian retail. With platforms like Alibaba and AliExpress, anyone can import products directly from manufacturers in China and sell them at significant markups in Nigeria.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦500,000. Focus on small, high-demand items like watches, jewelry, gadgets, and fashion accessories. These items have low shipping costs and high perceived value.' },
      { type: 'text', value: 'Where to Buy: Use Alibaba.com, AliExpress, or 1688.com. Find products with high demand in Nigeria. Use a freight forwarding company like Ojah or BuyLagosFast for shipping. Always order samples first to verify quality.' },
      { type: 'text', value: 'Profit Math: Smartwatch cost: ₦3,500 (China), shipping: ₦1,000, customs: ₦500. Total landed cost: ₦5,000. Sell at ₦12,000 - ₦15,000. Profit: ₦7,000 - ₦10,000 per unit. A single container can yield ₦1M+ in profits.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete mini importation masterclass with sourcing guides, shipping contacts, and market insights.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete Alibaba Sourcing Guide — Learn how to find reliable suppliers on Alibaba, negotiate prices, verify supplier credentials, and avoid scammers. Includes red flags to watch out for and a supplier evaluation checklist.' },
      { type: 'text', value: 'Best Products to Import in 2025 — Our research team has identified the 20 most profitable products to import this year. Each product includes estimated costs, selling prices, and demand projections.' },
      { type: 'text', value: 'Shipping & Clearing Agent Contacts — A curated list of reliable shipping companies and clearing agents with competitive rates. Includes their service areas, contact information, and customer reviews.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1566576912321-b58ed61e8e4e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Customs Clearance Step-by-Step — Navigating Nigerian customs can be challenging. This guide walks you through the entire clearance process, required documentation, duty calculations, and common pitfalls to avoid.' },
      { type: 'text', value: 'Import Duty Calculator — Use our interactive calculator to estimate your total import duties for different product categories. Accurate duty estimation is crucial for proper pricing and profit planning.' },
    ],
    videoUrl: 'dPadDuiBwss',
    price: 200000,
  },
]

const qaData = [
  { qaId: 'q1', userName: 'Chioma O.', question: 'Where do I buy Indomie wholesale in Lagos? I need a reliable distributor near Ikeja.', replies: ['Try Dufil Prima Foods at Ikeja GRA. Their minimum is 50 cartons.', 'I buy from Idumota Market, Oluwole Street. Ask for Alhaji Musa.'] },
  { qaId: 'q2', userName: 'Emeka O.', question: 'Is POS business still profitable in 2025 with so many agents around?', replies: ['Yes, find a location without many agents like estate entrances or market corners.', 'Add other services like bill payment and cable TV subscription to earn more.'] },
  { qaId: 'q3', userName: 'Blessing A.', question: 'How do I get NAFDAC number for pure water business? How long does it take?', replies: ['It takes about 2-4 weeks. Visit NAFDAC office in your state. Cost is around ₦15,000.', 'You need a water analysis report from a lab first, then apply with your business registration.'] },
  { qaId: 'q4', userName: 'Segun T.', question: 'Best phone accessories to start with as a beginner with ₦50k capital?', replies: ['Start with iPhone charging cables and earpods - they sell fastest.', 'Screen protectors and phone cases have the highest profit margin.'] },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  await Guide.deleteMany({})
  await QaItem.deleteMany({})
  await User.deleteMany({})
  console.log('Cleared existing data')

  await Guide.insertMany(guidesData)
  await QaItem.insertMany(qaData)
  console.log('Seeded guides and QA items')

  const adminExists = await User.findOne({ email: 'admin@bizguides.ng' })
  if (!adminExists) {
    await User.create({ email: 'admin@bizguides.ng', phone: '08000000000', password: 'admin123', name: 'Admin', role: 'admin' })
    console.log('Created admin user (admin@bizguides.ng / admin123)')
  }

  await mongoose.disconnect()
  console.log('Done')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
```

## File: client/src/api.ts
```typescript
import { BusinessGuide, QaItem } from './data/guides'

interface AuthUser {
  id: string
  phone: string
  email: string
  name: string
  role: string
  hasSeenOnboarding: boolean
  unlockedGuides: string[]
}

const BASE = '/api'

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token')
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

async function fetchJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...authHeaders(), ...init?.headers },
    ...init,
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(body || res.statusText)
  }
  return res.json()
}

export const api = {
  // Guides
  getGuides: () => fetchJSON<BusinessGuide[]>('/guides'),
  getGuide: (id: string) => fetchJSON<BusinessGuide>(`/guides/${id}`),
  getGuideAdmin: (id: string) => fetchJSON<BusinessGuide>(`/guides/admin/${id}`),
  unlockGuide: (id: string, reference: string) =>
    fetchJSON<{ success: boolean; unlockedGuides: string[] }>(`/guides/${id}/unlock`, {
      method: 'POST',
      body: JSON.stringify({ reference }),
    }),
  rateGuide: (id: string, rating: number) =>
    fetchJSON<{ success: boolean }>(`/guides/${id}/rate`, {
      method: 'POST',
      body: JSON.stringify({ rating }),
    }),
  createGuide: (guide: Partial<BusinessGuide>) =>
    fetchJSON<BusinessGuide>('/guides', { method: 'POST', body: JSON.stringify(guide) }),
  updateGuide: (id: string, guide: Partial<BusinessGuide>) =>
    fetchJSON<BusinessGuide>(`/guides/${id}`, { method: 'PUT', body: JSON.stringify(guide) }),
  deleteGuide: (id: string) =>
    fetchJSON<{ success: boolean }>(`/guides/${id}`, { method: 'DELETE' }),

  // QA
  getQaItems: () => fetchJSON<QaItem[]>('/qa'),
  postQuestion: (question: string, userName: string) =>
    fetchJSON<QaItem>('/qa', {
      method: 'POST',
      body: JSON.stringify({ question, userName }),
    }),
  postReply: (qaId: string, reply: string, userName: string) =>
    fetchJSON<{ success: boolean }>(`/qa/${qaId}/reply`, {
      method: 'POST',
      body: JSON.stringify({ reply, userName }),
    }),

  // Auth
  sendOtp: (phone: string) =>
    fetchJSON<{ success: boolean; message: string }>(
      '/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone }) },
    ),
  signup: (name: string, phone: string, password: string, otp: string, email?: string) =>
    fetchJSON<{ token: string; user: AuthUser }>(
      '/auth/signup', { method: 'POST', body: JSON.stringify({ name, phone, password, otp, email }) },
    ),
  login: (email: string, password: string) =>
    fetchJSON<{ token: string; user: AuthUser }>(
      '/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) },
    ),
  me: () =>
    fetchJSON<{ user: AuthUser }>('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    fetchJSON<{ success: boolean }>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
  completeOnboarding: (selectedIds: string[]) =>
    fetchJSON<{ success: boolean; awardedGuide: string; awardedGuideName: string }>('/auth/onboard', {
      method: 'POST',
      body: JSON.stringify({ selectedIds }),
    }),
}
```

## File: client/src/components/AuthContext.tsx
```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { api } from '../api'

export interface User {
  id: string
  phone: string
  email: string
  name: string
  role: string
  hasSeenOnboarding: boolean
  unlockedGuides: string[]
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, phone: string, password: string, otp: string, email?: string) => Promise<void>
  logout: () => void
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

const AuthContext = createContext<AuthContextType | null>(null)

function syncUnlockedGuides(unlockedGuides: string[]) {
  localStorage.setItem('unlockedGuides', JSON.stringify(unlockedGuides))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setLoading(false)
      return
    }
    api.me()
      .then((res) => {
        setUser(res.user)
        syncUnlockedGuides(res.user.unlockedGuides)
      })
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const res = await api.login(email, password)
    localStorage.setItem('token', res.token)
    syncUnlockedGuides(res.user.unlockedGuides)
    setUser(res.user)
  }

  const signup = async (name: string, phone: string, password: string, otp: string, email?: string) => {
    const res = await api.signup(name, phone, password, otp, email)
    localStorage.setItem('token', res.token)
    syncUnlockedGuides(res.user.unlockedGuides)
    setUser(res.user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('unlockedGuides')
    localStorage.removeItem('lastViewedGuide')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
```

## File: client/src/components/Header.tsx
```typescript
import { useLocation, useNavigate } from 'react-router-dom'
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

    </header>
  )
}
```

## File: client/src/components/PaymentDialog.tsx
```typescript
import { useState, useEffect } from 'react'
import { api } from '../api'
import { useAuth } from './AuthContext'

interface PaymentDialogProps {
  guideName: string
  guideId: string
  amount: number
  onClose: () => void
  onSuccess: () => void
}

declare global {
  interface Window {
    PaystackPop: {
      setup: (config: {
        key: string
        email: string
        amount: number
        ref: string
        onClose: () => void
        callback: (response: { reference: string; status: string }) => void
      }) => { openIframe: () => void }
    }
  }
}

export function PaymentDialog({ guideName, guideId, amount, onClose, onSuccess }: PaymentDialogProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scriptLoaded, setScriptLoaded] = useState(false)

  useEffect(() => {
    if (window.PaystackPop) {
      setScriptLoaded(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://js.paystack.co/v1/inline.js'
    script.onload = () => setScriptLoaded(true)
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handlePay = () => {
    setError(null)
    if (!window.PaystackPop) {
      setError('Payment system is loading. Please try again.')
      return
    }
    if (!user?.email) {
      setError('An email is required to process payment. Please add an email in your profile.')
      return
    }

    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
    if (!publicKey) {
      setError('Payment system not configured. Please contact support.')
      return
    }

    const reference = `BG_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`

    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: user.email,
      amount,
      ref: reference,
      onClose: () => {
        setLoading(false)
      },
      callback: async (response) => {
        setLoading(true)
        try {
          const result = await api.unlockGuide(guideId, response.reference)
          syncUnlockedGuides(result.unlockedGuides)
          onSuccess()
        } catch (err: any) {
          try {
            const msg = JSON.parse(err.message)
            setError(msg.error || 'Payment verification failed')
          } catch {
            setError('Payment verification failed. Please contact support.')
          }
        } finally {
          setLoading(false)
        }
      },
    })

    handler.openIframe()
  }

  return (
    <div className="dialog-overlay" onClick={() => !loading && onClose()}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>Unlock Full Guide</h3>
        <div className="dialog-sub">Pay securely with Paystack</div>
        <div className="dialog-price">₦{(amount / 100).toLocaleString()}</div>

        {error && <div className="dialog-error">{error}</div>}

        {!scriptLoaded ? (
          <div className="btn-pay" style={{ textAlign: 'center', padding: '16px 0', opacity: 0.6 }}>
            Loading payment...
          </div>
        ) : (
          <button
            className="btn-pay"
            onClick={handlePay}
            disabled={loading}
          >
            {loading ? (
              <span className="btn-processing">
                <span className="spinner" />
                Verifying...
              </span>
            ) : (
              <span>Pay ₦{(amount / 100).toLocaleString()}</span>
            )}
          </button>
        )}

        {!loading && (
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

function syncUnlockedGuides(unlockedGuides: string[]) {
  localStorage.setItem('unlockedGuides', JSON.stringify(unlockedGuides))
}
```

## File: client/src/components/VideoPlayer.tsx
```typescript
import { useState } from 'react'
import { onImageError } from '../utils/images'

interface VideoPlayerProps {
  videoUrl: string
}

export function VideoPlayer({ videoUrl }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)

  if (!videoUrl) {
    return null
  }

  if (playing) {
    return (
      <iframe
        className="video-frame"
        src={`https://www.youtube.com/embed/${videoUrl}?autoplay=1&playsinline=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Video guide"
      />
    )
  }

  return (
    <div className="video-container" onClick={() => setPlaying(true)}>
      <img
        src={`https://img.youtube.com/vi/${videoUrl}/hqdefault.jpg`}
        alt="Video thumbnail"
        loading="lazy"
        onError={onImageError}
      />
      <div className="play-overlay">
        <div className="play-btn">
          <div className="play-triangle" />
        </div>
        <div className="video-label">Watch 2min Overview</div>
        <div className="video-sublabel">How to start this business</div>
      </div>
    </div>
  )
}
```

## File: client/src/data/guides.ts
```typescript
export interface ContentBlock {
  type: 'text' | 'image' | 'video'
  value: string
}

export interface BusinessGuide {
  id: string
  name: string
  imageUrl: string
  minCapital: string
  freeContent: ContentBlock[]
  fullContent: ContentBlock[]
  color: string
  videoUrl: string
  price: number
  isUnlocked?: boolean
}

export interface QaItem {
  qaId: string
  userName: string
  question: string
  replies: string[]
}

export const guides: BusinessGuide[] = [
  {
    id: "indomie",
    name: "Indomie Wholesale",
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&h=300&fit=crop",
    minCapital: "₦250k",
    color: "#E53935",
    freeContent: [
      { type: 'text', value: 'Indomie instant noodles are one of the fastest-moving consumer goods in Nigeria. With the right approach, you can build a profitable wholesale business supplying retailers, schools, and food vendors across your area.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&h=400&fit=crop' },
      { type: 'text', value: 'The demand is consistent year-round, and the margins are reliable. Whether you are a student looking for side income or an experienced trader expanding your product line, Indomie wholesale offers a solid entry point into the fast-moving consumer goods (FMCG) space.' },
      { type: 'text', value: 'Capital Needed: You need ₦250,000 - ₦500,000 to start. Buy directly from Dufil Prima Foods or major distributors in Lagos. Start with 50-100 cartons. Each carton contains 40 packs of Indomie.' },
      { type: 'text', value: 'Where to Buy: Best places include Idumota Market (Lagos Island), Mile 12 Market, or contact Dufil Prima Foods directly at their Ikeja office. You can also find suppliers on Alibaba.com for bulk pricing if you are buying in very large quantities.' },
      { type: 'text', value: 'Profit Math: Buy a carton (40 packs) at ₦15,200. Sell each pack at ₦420 = ₦16,800 per carton. Profit: ₦1,600 per carton. Sell 50 cartons weekly = ₦80,000 profit per week. At this rate, you recoup your initial investment in 4-6 weeks.' },
    ],
    fullContent: [
      { type: 'text', value: 'You have unlocked the complete Indomie Wholesale masterclass. Below you will find verified supplier contacts, insider negotiation scripts, and everything you need to scale your business.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Full Verified Supplier List with Phone Numbers — We have compiled a list of 15 verified Indomie distributors across Lagos, Ibadan, and Abuja. Each listing includes the supplier\'s name, phone number, minimum order quantity, and current price per carton.' },
      { type: 'text', value: 'WhatsApp Group for Indomie Wholesalers — Join our private WhatsApp group where 200+ Indomie wholesalers share real-time price updates, bulk purchase opportunities, and market intelligence. This group alone has helped members save over ₦50,000 on average in their first month.' },
      { type: 'text', value: 'Negotiation Scripts for Better Prices — We provide word-for-word scripts you can use when negotiating with distributors. These scripts have been tested and proven to help wholesalers secure 5-10% discounts on their first order.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Delivery Logistics Guide — Learn how to arrange cost-effective delivery from your supplier to your storage location. We cover transportation options, estimated costs, and tips for reducing logistics expenses by up to 30%.' },
      { type: 'text', value: 'Sample Agreement Template with Retailers — Use our professionally drafted agreement template when supplying retailers. This agreement protects both parties and ensures timely payments. It has been reviewed by a business lawyer familiar with Nigerian commercial law.' },
    ],
    videoUrl: "fQTDw8UpQq4",
    price: 100000,
  },
  {
    id: "frozen",
    name: "Frozen Foods",

    imageUrl: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop",
    minCapital: "₦300k",
    color: "#1E88E5",
    freeContent: [
      { type: 'text', value: 'The frozen food business in Nigeria is booming. With increasing urbanization and busy lifestyles, more Nigerians are turning to frozen chicken, fish, and meat for their daily meals. This guide walks you through everything you need to start.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦300,000 - ₦600,000. You need a freezer (₦150k-₦250k) and stock. Chicken, fish, and meat are the fastest-moving items. A chest freezer is recommended for beginners as it is more energy-efficient.' },
      { type: 'text', value: 'Where to Buy: Buy from Lagos State Cold Chain hubs, Oko-Oba Abattoir, or wholesale markets like Mile 12. For chicken, contact Zartech or Amo Farms directly. These suppliers offer the best wholesale prices for bulk purchases.' },
      { type: 'text', value: 'Profit Math: Buy frozen chicken at ₦1,800/kg, sell at ₦2,500/kg. Profit: ₦700/kg. Sell 30kg daily = ₦21,000 daily profit. Add fish and beef for more variety and higher overall margins.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete frozen food business package with detailed supplier information, maintenance guides, and growth strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Top 10 Frozen Food Suppliers in Nigeria — Detailed profiles of the 10 best frozen food suppliers including their product range, pricing, delivery terms, and reliability ratings based on feedback from existing wholesalers.' },
      { type: 'text', value: 'Freezer Maintenance Guide — Proper freezer maintenance can extend the life of your equipment by years. This guide covers daily, weekly, and monthly maintenance routines, energy-saving tips, and troubleshooting common issues.' },
      { type: 'text', value: 'Best-Selling Products by Season — Learn which frozen products sell best during different seasons and holidays. Maximize your profits by stocking the right products at the right time.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Hygiene & NAFDAC Registration Guide — Compliance with NAFDAC regulations is essential for operating legally. This step-by-step guide walks you through the registration process, required documents, and renewal procedures.' },
      { type: 'text', value: 'Customer Retention Strategies — Learn proven strategies for building a loyal customer base, including loyalty programs, referral incentives, and quality assurance practices that keep customers coming back.' },
    ],
    videoUrl: "__JpThrHAug",
    price: 150000,
  },
  {
    id: "pos",
    name: "POS Business",

    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop",
    minCapital: "₦100k",
    color: "#43A047",
    freeContent: [
      { type: 'text', value: 'POS (Point of Sale) businesses have become one of the most accessible and profitable small businesses in Nigeria. With the right location and strategy, you can earn a steady daily income processing transactions.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦200,000. You need a POS machine (₦35k-₦70k) and float cash (₦50k-₦150k). Register with a bank or FinTech. Many providers offer the machine at a subsidized rate when you sign up.' },
      { type: 'text', value: 'Where to Get POS: Apply with OPay, PalmPay, Moniepoint, or FirstBank. They provide the machine and training. Most require your BVN and business address. The application process typically takes 1-2 weeks.' },
      { type: 'text', value: 'Profit Math: Charge ₦100 per ₦5,000 withdrawal. If 50 people withdraw ₦5,000 daily = ₦5,000 daily. Plus transfer fees, bill payments, and airtime commissions can add another ₦2,000-₦3,000 daily.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete POS business mastery guide with insider tips for maximizing your earnings.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete POS Agent Registration Guide — Step-by-step instructions for registering as a POS agent with OPay, PalmPay, Moniepoint, and FirstBank. Includes required documents, application links, and tips for fast approval.' },
      { type: 'text', value: 'How to Get Higher Transaction Limits — Most agents start with low transaction limits. This guide shows you how to systematically increase your limits to process more transactions and earn higher commissions.' },
      { type: 'text', value: 'Best Locations for POS Business — Location is the most important factor for POS business success. We analyze the best locations across different city types and provide a scoring system to evaluate potential spots.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Troubleshooting Common POS Issues — A comprehensive guide to resolving common POS machine problems including network issues, printing errors, and transaction failures. Minimize downtime and keep your business running smoothly.' },
      { type: 'text', value: 'Daily Record-Keeping Template — Download our professionally designed Excel template for tracking daily transactions, expenses, and profits. Proper record-keeping helps you identify trends and make informed business decisions.' },
    ],
    videoUrl: "V2pl6gKnxbc",
    price: 80000,
  },
  {
    id: "purewater",
    name: "Pure Water",

    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop",
    minCapital: "₦50k",
    color: "#00ACC1",
    freeContent: [
      { type: 'text', value: 'Pure water (sachet water) production is one of the most accessible manufacturing businesses in Nigeria. With low startup costs and consistent demand, it is an excellent option for first-time business owners.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with just ₦50,000 - ₦150,000. Buy a sealing machine (₦40k), nylon rolls, and water storage drum. Get NAFDAC registration. The equipment is readily available and easy to operate.' },
      { type: 'text', value: 'Where to Buy: Get your sealing machine from Alaba International Market or online on Jumia/Konga. Buy nylon from Lagos Mainland Market. Source clean water from borehole owners in your area.' },
      { type: 'text', value: 'Profit Math: Cost per bag: ₦120 (nylon ₦20, water ₦50, labour ₦30, transport ₦20). Selling price: ₦300 per bag. Profit: ₦180 per bag. Sell 50 bags daily = ₦9,000 profit.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete pure water business package with everything you need to start and scale.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?w=600&h=400&fit=crop' },
      { type: 'text', value: 'NAFDAC Registration Step-by-Step — Complete guide to getting your NAFDAC registration number. Covers the application process, required documents, fees, and timeline. Includes tips for passing the mandatory inspection.' },
      { type: 'text', value: 'Water Treatment & Quality Guide — Learn about water treatment methods, quality testing procedures, and how to ensure your product meets NAFDAC standards. Includes a list of recommended water testing laboratories.' },
      { type: 'text', value: 'Packaging Design Templates — Professional packaging design templates you can customize for your brand. Good packaging helps your product stand out and builds customer trust.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Distribution Channels for Maximum Sales — Learn how to build an effective distribution network. We cover strategies for reaching retailers, schools, churches, and event organizers.' },
      { type: 'text', value: 'Pure Water Business Calculator — An interactive Excel calculator that helps you compute your production costs, break-even point, and projected profits based on your specific inputs.' },
    ],
    videoUrl: "EYN-JG0uAKE",
    price: 60000,
  },
  {
    id: "phone",
    name: "Phone Accessories",

    imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop",
    minCapital: "₦50k",
    color: "#7B1FA2",
    freeContent: [
      { type: 'text', value: 'Phone accessories are among the most profitable items you can sell in Nigeria. With low startup capital and high demand, this business offers excellent returns for both small-scale and large-scale traders.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start small with ₦50,000 - ₦200,000. Buy chargers, earphones, screen protectors, phone cases, and power banks. Focus on fast-moving items like iPhone charging cables and universal earphones.' },
      { type: 'text', value: 'Where to Buy: Best sources include Computer Village (Ikeja), Alaba International Market, or import directly from China via Alibaba. Local suppliers give better prices for small quantities, while importing is better for bulk orders.' },
      { type: 'text', value: 'Profit Math: Phone case cost: ₦500, sell at ₦1,500. Charger cost: ₦800, sell at ₦2,000. Screen protector cost: ₦200, sell at ₦800. Average markup is 150-200%, making this one of the most profitable retail businesses.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete phone accessories business blueprint with supplier lists and marketing strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&h=400&fit=crop' },
      { type: 'text', value: 'List of 20 Verified Phone Accessory Suppliers — Comprehensive list of suppliers in Computer Village, Alaba, and online platforms. Each listing includes contact information, product range, and pricing notes.' },
      { type: 'text', value: 'How to Spot Quality Products vs Fake — A practical guide to distinguishing between original and counterfeit products. This knowledge will protect your reputation and reduce customer complaints.' },
      { type: 'text', value: 'Instagram & WhatsApp Marketing Guide — Learn how to market your phone accessories effectively on social media. Includes content ideas, posting schedules, and strategies for converting followers into customers.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Pricing Strategy for Maximum Profit — Detailed pricing strategies for different product categories. Learn how to price competitively while maintaining healthy profit margins.' },
      { type: 'text', value: 'Refund & Exchange Policy Template — A professionally written refund and exchange policy that protects your business while maintaining customer satisfaction. Includes Nigerian consumer law compliance notes.' },
    ],
    videoUrl: "jqZNBvV883E",
    price: 100000,
  },
  {
    id: "importation",
    name: "Mini Importation",

    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop",
    minCapital: "₦100k",
    color: "#FF6F00",
    freeContent: [
      { type: 'text', value: 'Mini importation has transformed Nigerian retail. With platforms like Alibaba and AliExpress, anyone can import products directly from manufacturers in China and sell them at significant markups in Nigeria.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦500,000. Focus on small, high-demand items like watches, jewelry, gadgets, and fashion accessories. These items have low shipping costs and high perceived value.' },
      { type: 'text', value: 'Where to Buy: Use Alibaba.com, AliExpress, or 1688.com. Find products with high demand in Nigeria. Use a freight forwarding company like Ojah or BuyLagosFast for shipping. Always order samples first to verify quality.' },
      { type: 'text', value: 'Profit Math: Smartwatch cost: ₦3,500 (China), shipping: ₦1,000, customs: ₦500. Total landed cost: ₦5,000. Sell at ₦12,000 - ₦15,000. Profit: ₦7,000 - ₦10,000 per unit. A single container can yield ₦1M+ in profits.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete mini importation masterclass with sourcing guides, shipping contacts, and market insights.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete Alibaba Sourcing Guide — Learn how to find reliable suppliers on Alibaba, negotiate prices, verify supplier credentials, and avoid scammers. Includes red flags to watch out for and a supplier evaluation checklist.' },
      { type: 'text', value: 'Best Products to Import in 2025 — Our research team has identified the 20 most profitable products to import this year. Each product includes estimated costs, selling prices, and demand projections.' },
      { type: 'text', value: 'Shipping & Clearing Agent Contacts — A curated list of reliable shipping companies and clearing agents with competitive rates. Includes their service areas, contact information, and customer reviews.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1566576912321-b58ed61e8e4e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Customs Clearance Step-by-Step — Navigating Nigerian customs can be challenging. This guide walks you through the entire clearance process, required documentation, duty calculations, and common pitfalls to avoid.' },
      { type: 'text', value: 'Import Duty Calculator — Use our interactive calculator to estimate your total import duties for different product categories. Accurate duty estimation is crucial for proper pricing and profit planning.' },
    ],
    videoUrl: "dPadDuiBwss",
    price: 200000,
  },
]

export const qaItems: QaItem[] = [
  {
    qaId: "q1",
    userName: "Chioma O.",
    question: "Where do I buy Indomie wholesale in Lagos? I need a reliable distributor near Ikeja.",
    replies: [
      "Try Dufil Prima Foods at Ikeja GRA. Their minimum is 50 cartons.",
      "I buy from Idumota Market, Oluwole Street. Ask for Alhaji Musa.",
    ],
  },
  {
    qaId: "q2",
    userName: "Emeka O.",
    question: "Is POS business still profitable in 2025 with so many agents around?",
    replies: [
      "Yes, find a location without many agents like estate entrances or market corners.",
      "Add other services like bill payment and cable TV subscription to earn more.",
    ],
  },
  {
    qaId: "q3",
    userName: "Blessing A.",
    question: "How do I get NAFDAC number for pure water business? How long does it take?",
    replies: [
      "It takes about 2-4 weeks. Visit NAFDAC office in your state. Cost is around ₦15,000.",
      "You need a water analysis report from a lab first, then apply with your business registration.",
    ],
  },
  {
    qaId: "q4",
    userName: "Segun T.",
    question: "Best phone accessories to start with as a beginner with ₦50k capital?",
    replies: [
      "Start with iPhone charging cables and earpods - they sell fastest.",
      "Screen protectors and phone cases have the highest profit margin.",
    ],
  },
]

export function getGuideById(id: string): BusinessGuide | undefined {
  return guides.find((g) => g.id === id)
}
```

## File: client/src/pages/GuideDetailPage.tsx
```typescript
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { BusinessGuide, ContentBlock } from '../data/guides'
import { api } from '../api'
import { useAuth } from '../components/AuthContext'
import { VideoPlayer } from '../components/VideoPlayer'
import { PaymentDialog } from '../components/PaymentDialog'
import { onImageError } from '../utils/images'

function renderContent(blocks: ContentBlock[]) {
  return blocks.map((block, i) => {
    if (block.type === 'image') {
      return (
        <img
          key={i}
          className="content-image"
          src={block.value}
          alt=""
          loading="lazy"
          onError={onImageError}
        />
      )
    }
    if (block.type === 'video') {
      return (
        <div key={i} className="content-video">
          <iframe
            src={`https://www.youtube.com/embed/${block.value}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Video content"
          />
        </div>
      )
    }
    return <p key={i} className="content-text">{block.value}</p>
  })
}

export function GuideDetailPage() {
  const { guideId } = useParams<{ guideId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [guide, setGuide] = useState<BusinessGuide | null>(null)
  const [loading, setLoading] = useState(true)
  const [unlocked, setUnlocked] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [qaText, setQaText] = useState('')
  const [qaSubmitted, setQaSubmitted] = useState(false)
  const [qaError, setQaError] = useState('')
  const [rating, setRating] = useState(0)
  const [submittedRating, setSubmittedRating] = useState(0)
  const [ratingError, setRatingError] = useState('')

  const isAdmin = user?.role === 'admin'

  useEffect(() => {
    if (!guideId) return
    setLoading(true)
    const fetchGuide = isAdmin ? api.getGuideAdmin(guideId) : api.getGuide(guideId)
    fetchGuide
      .then(setGuide)
      .catch(() => setGuide(null))
      .finally(() => setLoading(false))
  }, [guideId, isAdmin])

  useEffect(() => {
    if (guideId) {
      localStorage.setItem('lastViewedGuide', guideId)

      if (guide?.isUnlocked) {
        setUnlocked(true)
        return
      }

      if (isAdmin) {
        setUnlocked(true)
        return
      }

      const stored = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
      const fromUser = user?.unlockedGuides || []
      const allUnlocked = [...new Set([...stored, ...fromUser])]
      if (allUnlocked.length > stored.length) {
        localStorage.setItem('unlockedGuides', JSON.stringify(allUnlocked))
      }
      setUnlocked(allUnlocked.includes(guideId))
    }
  }, [guideId, isAdmin, user?.unlockedGuides, guide?.isUnlocked])

  const handleSubmitQuestion = async () => {
    if (!qaText.trim()) return
    setQaError('')
    try {
      await api.postQuestion(qaText.trim(), user?.name || 'Anonymous')
      setQaSubmitted(true)
    } catch {
      setQaError('Failed to submit question. Please try again.')
    }
  }

  const handleSubmitRating = async () => {
    if (rating === 0) return
    setRatingError('')
    try {
      await api.rateGuide(guideId!, rating)
      setSubmittedRating(rating)
    } catch {
      setRatingError('Failed to submit rating. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="page-container" style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--light-text)' }}>
        Loading guide...
      </div>
    )
  }

  if (!guide) {
    return (
      <div className="page-container" style={{ padding: '40px 24px' }}>
        <button className="back-link" onClick={() => navigate(-1)}>
          <span className="back-arrow">{'←'}</span>
          Back
        </button>
        <h1 style={{ marginTop: 16 }}>Guide not found</h1>
      </div>
    )
  }

  return (
    <>
      <div className="page-container" style={{ paddingTop: 40 }}>
        <button className="back-link" onClick={() => navigate(-1)}>
          <span className="back-arrow">{'←'}</span>
          Back to guides
        </button>
        <h1 style={{ marginTop: 16, marginBottom: 24 }}>{guide.name}</h1>
        <div className="video-section">
          <VideoPlayer videoUrl={guide.videoUrl} />
        </div>

        <div className="content-grid">
          <div className="content-main">
            <div className="guide-content">
              <h2>Free Overview</h2>
              <div className="content-blocks">
                {renderContent(guide.freeContent)}
              </div>

              {unlocked && (guide.fullContent?.length ?? 0) > 0 && (
                <>
                  <div className="full-content-divider">
                    <span>Full Guide</span>
                  </div>
                  <div className="content-blocks">
                    {renderContent(guide.fullContent)}
                  </div>
                </>
              )}
            </div>

            <div className="interaction-section">
              <div className="interaction-grid">
                <div className="interaction-card">
                  <h4>
                    <span className="section-icon">{'💬'}</span>
                    Ask a Question
                  </h4>
                  <textarea
                    placeholder={`Ask a question about ${guide.name}...`}
                    value={qaText}
                    onChange={(e) => setQaText(e.target.value)}
                    disabled={qaSubmitted}
                  />
                  {qaError && <div className="field-error">{qaError}</div>}
                  {qaSubmitted ? (
                    <div className="rating-submitted">Question submitted!</div>
                  ) : (
                    <button
                      className="btn-submit"
                      disabled={!qaText.trim()}
                      onClick={handleSubmitQuestion}
                    >
                      Submit Question
                    </button>
                  )}
                </div>

                <div className="interaction-card">
                  <h4>
                    <span className="section-icon">{'⭐'}</span>
                    Rate this guide
                  </h4>
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        key={i}
                        className={i <= rating ? 'active' : ''}
                        onClick={() => setRating(i)}
                        disabled={submittedRating > 0}
                      >
                        {i <= rating ? '★' : '☆'}
                      </button>
                    ))}
                  </div>
                  {ratingError && <div className="field-error">{ratingError}</div>}
                  {submittedRating === 0 ? (
                    <button
                      className="btn-rate"
                      disabled={rating === 0}
                      onClick={handleSubmitRating}
                    >
                      Submit Rating
                    </button>
                  ) : (
                    <div className="rating-submitted">
                      You rated this guide {submittedRating}/5
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {!isAdmin && (
            <div className="content-sidebar">
              <div className="sidebar-card">
                <img
                  className="sidebar-image"
                  src={guide.imageUrl}
                  alt={guide.name}
                  loading="lazy"
                  onError={onImageError}
                />
                <div className="sidebar-card-body">
                  <h3>{unlocked ? 'Full Guide: Unlocked' : 'Unlock Full Guide'}</h3>
                  {unlocked ? (
                    <div className="unlocked-content">
                      <h4>
                        <span className="section-icon">{'✅'}</span>
                        You have full access
                      </h4>
                      <p>The complete guide with tips, resources, and insider knowledge has been unlocked.</p>
                    </div>
                  ) : (
                    <>
                      <p>
                        Get the complete guide with detailed information, insider tips, and resources to launch your {guide.name.toLowerCase()} business the right way.
                      </p>
                      <div className="price">
                         ₦{(guide.price / 100).toLocaleString()} <span className="price-sub">one-time payment</span>
                      </div>
                      {user ? (
                        <button className="btn-unlock" onClick={() => setShowPayment(true)}>
                          <span className="btn-icon-img">{'💳'}</span>
                          Pay with Paystack
                        </button>
                      ) : (
                        <button className="btn-unlock" onClick={() => navigate('/login')}>
                          Sign in to unlock
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {showPayment && (
          <PaymentDialog
            guideName={guide.name}
            guideId={guide.id}
            amount={guide.price}
            onClose={() => setShowPayment(false)}
            onSuccess={() => {
              setShowPayment(false)
              setUnlocked(true)
            }}
          />
        )}
      </div>
    </>
  )
}
```

## File: client/src/pages/GuidesPage.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { api } from '../api'
import { onImageError } from '../utils/images'

export function GuidesPage() {
  const navigate = useNavigate()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.getGuides().then(setGuides).catch(console.error).finally(() => setLoading(false))
  }, [])

  const filtered = guides.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="guides-list-hero">
        <div className="guides-list-hero-bg" />
        <div className="guides-list-hero-content">
          <span className="section-eyebrow">All Guides</span>
          <h1>Business Guides</h1>
          <p>Choose a business and follow our step-by-step playbook to get started.</p>
        </div>
      </div>

      <div className="page-container">
        <section className="section" style={{ paddingTop: 24 }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <div className="loading-text">Loading guides...</div>
          ) : (
            <div className="guide-grid">
              {filtered.map((guide) => (
                <div
                  key={guide.id}
                  className="guide-card"
                  onClick={() => navigate(`/guide/${guide.id}`)}
                >
                  <div className="card-image-wrapper">
                    <img
                      className="card-image"
                      src={guide.imageUrl}
                      alt={guide.name}
                      loading="lazy"
                      onError={onImageError}
                    />
                    <div className="card-image-overlay" />
                    <div className="card-badge">{guide.minCapital}</div>
                  </div>
                  <div className="card-body">
                    <h3>{guide.name}</h3>
                    <div className="card-desc">
                      Step-by-step guide to launch your {guide.name.toLowerCase()} business.
                    </div>
                  </div>
                  <div className="card-footer">
                    <span>
                      {'📖'} Step-by-step guide
                    </span>
                    <span className="card-arrow">{'➡️'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
```

## File: client/src/pages/HomePage.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide, guides as staticGuides } from '../data/guides'
import { api } from '../api'
import { useAuth } from '../components/AuthContext'
import { onImageError } from '../utils/images'

const minGuidePrice = Math.min(...staticGuides.map(g => g.price))

export function HomePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getGuides().then(setGuides).catch(console.error).finally(() => setLoading(false))
  }, [])

  const lastViewedId = localStorage.getItem('lastViewedGuide')
  const lastGuide = lastViewedId ? guides.find(g => g.id === lastViewedId) : null

  return (
    <>
      <section className="hero">
        <div className="hero-bg-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">Nigeria's #1 Business Guide Platform</div>
          <h1>Start Small.<br /><span className="hero-accent">Win Big.</span></h1>
          <p>Step-by-step business guides for Nigerian entrepreneurs. From finding suppliers to making your first sale â€” we show you the exact way.</p>
          <div className="hero-actions">
            <button className="hero-cta-primary" onClick={() => navigate('/guides')}>
              Explore Guides
            </button>
            <button className="hero-cta-secondary" onClick={() => navigate('/qa')}>
              Ask a Question
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span>6</span> Business Guides</div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><span>From {'₦'}{(minGuidePrice / 100).toLocaleString()}</span> Per Guide</div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><span>100%</span> Actionable</div>
          </div>
        </div>
      </section>

      <div className="feature-strip">
        <div className="feature-strip-grid">
          <div className="feature-item">
            <span className="feature-icon">{'📋'}</span>
            <div>
              <strong>Step-by-step playbooks</strong>
              <p>No guesswork — exact steps from Day 1 to first profit.</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">{'📞'}</span>
            <div>
              <strong>Verified supplier contacts</strong>
              <p>Real phone numbers and markets, not outdated directories.</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">{'💳'}</span>
            <div>
              <strong>Pay once, keep forever</strong>
              <p>One-time ₦{(minGuidePrice / 100).toLocaleString()} unlock. No subscriptions, no recurring fees.</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">{'❓'}</span>
            <div>
              <strong>Community Q&A</strong>
              <p>Ask questions, get answers from people already in the business.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-container">
        {lastGuide && !loading && (
          <div style={{ marginTop: -24, position: 'relative', zIndex: 2 }}>
            <div className="pick-card" onClick={() => navigate(`/guide/${lastGuide.id}`)}>
              <img
                className="pick-image"
                src={lastGuide.imageUrl}
                alt={lastGuide.name}
                loading="lazy"
                onError={onImageError}
              />
              <div style={{ flex: 1 }}>
                <div className="pick-label">Continue Where You Left Off</div>
                <div className="pick-name">{lastGuide.name}</div>
                <div className="pick-capital">You can start with {lastGuide.minCapital}</div>
              </div>
              <span className="pick-arrow">{'➡️'}</span>
            </div>
          </div>
        )}

        <section className="section">
          <div className="section-header">
            <span className="section-eyebrow">Business Guides</span>
            <h2>Popular Business Guides</h2>
            <p>Curated step-by-step guides to help you start and grow your business with confidence.</p>
          </div>

          {loading ? (
            <div className="loading-text">Loading guides...</div>
          ) : (
            <div className="guide-grid">
              {guides.map((guide) => (
                <div
                  key={guide.id}
                  className="guide-card"
                  onClick={() => navigate(`/guide/${guide.id}`)}
                >
                  <div className="card-image-wrapper">
                    <img
                      className="card-image"
                      src={guide.imageUrl}
                      alt={guide.name}
                      loading="lazy"
                      onError={onImageError}
                    />
                    <div className="card-image-overlay" />
                    <div className="card-badge">{guide.minCapital}</div>
                  </div>
                  <div className="card-body">
                    <h3>{guide.name}</h3>
                    <div className="card-desc">
                      Step-by-step guide to launch your {guide.name.toLowerCase()} business.
                    </div>
                  </div>
                  <div className="card-footer">
                    <span>
                      {'📖'} Step-by-step guide
                    </span>
                    {user?.role !== 'admin' && (
                      <span>
                        {'⭐'} Unlock full guide
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
```

## File: client/src/pages/LoginPage.tsx
```typescript
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { PasswordInput } from '../components/PasswordInput'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setError(msg.error || 'Login failed')
      } catch {
        setError('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-visual-logo">BizGuides</div>
          <p>&ldquo;The right guide can save you months of trial and error.&rdquo;</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Welcome back</h1>
          <div className="auth-sub">Sign in to your BizGuides account</div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email or Phone</label>
              <input
                type="text"
                inputMode="email"
                placeholder="you@example.com or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="btn-auth" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            Don&apos;t have an account? <Link to="/signup">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
```

## File: client/src/pages/ProfilePage.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { useAuth } from '../components/AuthContext'
import { api } from '../api'

export function ProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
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
```

## File: client/src/pages/SignupPage.tsx
```typescript
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { PasswordInput } from '../components/PasswordInput'
import { api } from '../api'

export function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'form' | 'otp'>('form')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  const handleSendOtp = async () => {
    setError('')
    if (!phone.trim() || phone.trim().length < 10) {
      setError('Please enter a valid phone number')
      return
    }
    setLoading(true)
    try {
      await api.sendOtp(phone.trim())
      setOtpSent(true)
      setStep('otp')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setError(msg.error || 'Failed to send OTP')
      } catch {
        setError('Failed to send OTP. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (otp.length < 4) {
      setError('Please enter the OTP sent to your phone')
      return
    }
    setLoading(true)
    try {
      await signup(name.trim(), phone.trim(), password, otp.trim(), email.trim() || undefined)
      navigate('/')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setError(msg.error || 'Sign up failed')
      } catch {
        setError('Sign up failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-visual-logo">BizGuides</div>
          <p>&ldquo;The right guide can save you months of trial and error.&rdquo;</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Create account</h1>
          <div className="auth-sub">Start your business journey with BizGuides</div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 08031234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                disabled={otpSent}
              />
            </div>

            {!otpSent ? (
              <button
                type="button"
                className="btn-auth"
                onClick={handleSendOtp}
                disabled={loading}
                style={{ marginBottom: 16 }}
              >
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            ) : (
              <>
                <div className="form-group">
                  <label>Email (optional)</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <PasswordInput
                  label="Password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />

                <div className="form-group">
                  <label>OTP Code</label>
                  <div className="otp-row">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Enter 6-digit code"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      required
                    />
                    <button
                      type="button"
                      className="btn-resent-otp"
                      onClick={handleSendOtp}
                      disabled={loading}
                    >
                      Resend
                    </button>
                  </div>
                </div>

                <button className="btn-auth" type="submit" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </>
            )}
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
```

## File: server/src/models/User.ts
```typescript
import mongoose, { Schema, Document } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  email?: string
  phone: string
  password: string
  name: string
  role: 'user' | 'admin'
  selectedBusinesses: string[]
  hasSeenOnboarding: boolean
  freeGuideAwarded: boolean
  awardedGuide: string
  unlockedGuides: string[]
  otp?: string
  otpExpires?: Date
  comparePassword(candidate: string): Promise<boolean>
}

const UserSchema = new Schema<IUser>({
  email: { type: String, unique: true, sparse: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  selectedBusinesses: { type: [String], default: [] },
  hasSeenOnboarding: { type: Boolean, default: false },
  freeGuideAwarded: { type: Boolean, default: false },
  awardedGuide: { type: String, default: '' },
  unlockedGuides: { type: [String], default: [] },
  otp: { type: String },
  otpExpires: { type: Date },
}, { timestamps: true })

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

UserSchema.methods.comparePassword = async function (candidate: string) {
  return bcrypt.compare(candidate, this.password)
}

export const User = mongoose.model<IUser>('User', UserSchema)
```

## File: server/src/routes/guides.ts
```typescript
import { Router, Request, Response } from 'express'
import https from 'https'
import jwt from 'jsonwebtoken'
import { Guide } from '../models/Guide'
import { User } from '../models/User'
import { requireAuth, requireAdmin, AuthPayload } from '../middleware'

const router = Router()

function verifyPaystackTransaction(reference: string): Promise<{ status: boolean; amount: number }> {
  return new Promise((resolve, reject) => {
    const secretKey = process.env.PAYSTACK_SECRET_KEY
    if (!secretKey) {
      reject(new Error('PAYSTACK_SECRET_KEY not configured'))
      return
    }
    const options = {
      hostname: 'api.paystack.co',
      path: `/transaction/verify/${encodeURIComponent(reference)}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
    }
    const req = https.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        try {
          const json = JSON.parse(data)
          resolve({ status: json.status, amount: json.data?.amount || 0 })
        } catch {
          reject(new Error('Invalid Paystack response'))
        }
      })
    })
    req.on('error', reject)
    req.end()
  })
}

router.get('/', async (_req: Request, res: Response) => {
  try {
    const guides = await Guide.find().select('-fullContent')
    res.json(guides)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guides' })
  }
})

router.get('/admin/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    const result = guide.toObject()
    ;(result as any).isUnlocked = true
    res.json(result)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guide' })
  }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }

    const JWT_SECRET = process.env.JWT_SECRET || 'bizguides-jwt-secret-dev'
    let isUnlocked = false
    let isAdmin = false
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const token = authHeader.slice(7)
        const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload
        const user = await User.findById(decoded.userId)
        if (user) {
          if (user.unlockedGuides.includes(guide.id)) {
            isUnlocked = true
          }
          if (user.role === 'admin') {
            isAdmin = true
          }
        }
      } catch {
        // token invalid — treat as unauthenticated
      }
    }

    const result = guide.toObject()
    ;(result as any).isUnlocked = isUnlocked || isAdmin
    if (!isUnlocked && !isAdmin) {
      delete (result as any).fullContent
    }
    res.json(result)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guide' })
  }
})

router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { id, name, minCapital, freeContent, fullContent, color, videoUrl, imageUrl, price } = req.body
    if (!id?.trim() || !name?.trim()) {
      res.status(400).json({ error: 'id and name are required' })
      return
    }
    const existing = await Guide.findOne({ id: id.trim() })
    if (existing) {
      res.status(409).json({ error: 'A guide with this ID already exists' })
      return
    }
    const guide = new Guide({ id: id.trim(), name, minCapital, freeContent, fullContent, color, videoUrl, imageUrl, price })
    await guide.save()
    res.status(201).json(guide)
  } catch {
    res.status(500).json({ error: 'Failed to create guide' })
  }
})

router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    const allowed = ['name', 'minCapital', 'freeContent', 'fullContent', 'color', 'videoUrl', 'imageUrl', 'price']
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        (guide as any)[key] = req.body[key]
      }
    }
    await guide.save()
    res.json(guide)
  } catch {
    res.status(500).json({ error: 'Failed to update guide' })
  }
})

router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    await Guide.deleteOne({ id: req.params.id })
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to delete guide' })
  }
})

router.post('/:id/unlock', requireAuth, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }

    const { reference } = req.body
    if (!reference) {
      res.status(400).json({ error: 'Payment reference is required' })
      return
    }

    const verification = await verifyPaystackTransaction(reference)
    if (!verification.status) {
      res.status(400).json({ error: 'Payment verification failed' })
      return
    }

    const expectedAmount = guide.price
    if (verification.amount !== expectedAmount) {
      res.status(400).json({ error: 'Invalid payment amount' })
      return
    }

    const user = await User.findById(req.user!.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }

    if (!user.unlockedGuides.includes(guide.id)) {
      user.unlockedGuides.push(guide.id)
      await user.save()
    }

    res.json({ success: true, unlockedGuides: user.unlockedGuides })
  } catch (err: any) {
    if (err.message === 'PAYSTACK_SECRET_KEY not configured') {
      res.status(500).json({ error: 'Payment system not configured. Please contact support.' })
      return
    }
    res.status(500).json({ error: 'Failed to unlock guide' })
  }
})

router.post('/:id/rate', async (req: Request, res: Response) => {
  try {
    const { rating } = req.body
    if (!rating || rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5' })
      return
    }
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    guide.ratings.push(rating)
    await guide.save()
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to submit rating' })
  }
})

export default router
```

## File: client/src/components/BusinessSelectDialog.tsx
```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { BusinessGuide } from '../data/guides'
import { useAuth } from './AuthContext'
import { onImageError } from '../utils/images'

interface BusinessSelectDialogProps {
  onComplete: () => void
}

export function BusinessSelectDialog({ onComplete }: BusinessSelectDialogProps) {
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [fetchedGuides, setFetchedGuides] = useState<BusinessGuide[]>([])
  const [step, setStep] = useState<'select' | 'awarded'>('select')
  const [awardedGuide, setAwardedGuide] = useState<BusinessGuide | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.getGuides().then(setFetchedGuides).catch(() => {})
  }, [])

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const completeOnboarding = (ids: string[]) =>
    api.completeOnboarding(ids).then((res) => {
      const awarded = fetchedGuides.find((g) => g.id === res.awardedGuide)
      setAwardedGuide(awarded || null)
      setStep('awarded')

      const unlocked = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
      if (!unlocked.includes(res.awardedGuide)) {
        unlocked.push(res.awardedGuide)
        localStorage.setItem('unlockedGuides', JSON.stringify(unlocked))
      }
    })

  const dismiss = () => {
    setUser((prev) => prev ? { ...prev, hasSeenOnboarding: true } : null)
    onComplete()
  }

  const handleContinue = async () => {
    setSubmitting(true)
    try {
      await completeOnboarding([...selectedIds])
    } catch {
      setSubmitting(false)
      dismiss()
    }
  }

  const handleSkip = async () => {
    setSubmitting(true)
    try {
      await completeOnboarding([])
    } catch {
      setSubmitting(false)
      dismiss()
    }
  }

  if (step === 'awarded') {
    const handleCheckItOut = () => {
      dismiss()
      if (awardedGuide) navigate(`/guide/${awardedGuide.id}`)
    }

    return (
      <div className="dialog-overlay">
        <div className="dialog dialog-awarded" onClick={(e) => e.stopPropagation()}>
          {awardedGuide ? (
            <>
              <div className="awarded-badge">Congratulations!</div>
              <div className="awarded-image">
                <img src={awardedGuide.imageUrl} alt={awardedGuide.name} onError={onImageError} />
              </div>
              <h3>You've won a free guide!</h3>
              <div className="dialog-sub">
                <strong>{awardedGuide.name}</strong> has been unlocked for you â€” completely free.
              </div>
              <div className="awarded-meta">
                <span>Step-by-step guide</span>
                <span>{awardedGuide.minCapital}</span>
              </div>
              <button className="btn-auth" onClick={handleCheckItOut}>
                Check it out
              </button>
              <button className="btn-skip" onClick={dismiss}>
                Maybe later
              </button>
            </>
          ) : (
            <>
              <h3>Welcome to BizGuides!</h3>
              <div className="dialog-sub">
                Enjoy your free guide and start your business journey!
              </div>
              <button className="btn-auth" onClick={dismiss}>
                Start Exploring
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="dialog-overlay">
      <div className="dialog dialog-select" onClick={(e) => e.stopPropagation()}>
        <h3>Welcome to BizGuides</h3>
        <div className="dialog-sub">
          Which businesses are you interested in? Select all that apply, and we'll award you a free guide to get started.
        </div>

        <div className="business-grid">
          {fetchedGuides.map((guide) => {
            const selected = selectedIds.has(guide.id)
            return (
              <div
                key={guide.id}
                className={`business-option${selected ? ' selected' : ''}`}
                onClick={() => toggle(guide.id)}
              >
                <div className="business-option-check">
                  {selected && <span className="check-icon">{'✅'}</span>}
                </div>
                <div className="business-option-icon">
                  <img src={guide.imageUrl} alt={guide.name} onError={onImageError} />
                </div>
                <div className="business-option-name">{guide.name}</div>
                <div className="business-option-capital">{guide.minCapital}</div>
              </div>
            )
          })}
        </div>

        <div className="dialog-actions">
          <button className="btn-auth" onClick={handleContinue} disabled={submitting}>
            {submitting ? 'Awarding...' : selectedIds.size > 0 ? `Continue (${selectedIds.size})` : 'Continue'}
          </button>
          <button className="btn-skip" onClick={handleSkip} disabled={submitting}>
            Skip â€” surprise me
          </button>
        </div>
      </div>
    </div>
  )
}
```

## File: server/src/routes/auth.ts
```typescript
import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User'
import { Guide } from '../models/Guide'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'bizguides-jwt-secret-dev'

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

router.post('/send-otp', async (req: Request, res: Response) => {
  try {
    const { phone } = req.body
    if (!phone?.trim()) {
      res.status(400).json({ error: 'Phone number is required' })
      return
    }

    const existing = await User.findOne({ phone: phone.trim() })
    if (existing) {
      if (existing.name && existing.password) {
        res.status(409).json({ error: 'Phone number already registered. Please login.' })
        return
      }
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000)
      existing.otp = otp
      existing.otpExpires = otpExpires
      await existing.save()
      console.log(`[OTP] ${phone}: ${otp}`)
      res.json({ success: true, message: 'OTP sent to your phone' })
      return
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000)

    const user = new User({
      phone: phone.trim(),
      otp,
      otpExpires,
      name: '',
      password: '',
    })
    await user.save()

    console.log(`[OTP] ${phone}: ${otp}`)

    res.json({ success: true, message: 'OTP sent to your phone' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to send OTP' })
  }
})

router.post('/signup', async (req: Request, res: Response) => {
  try {
    const { name, phone, email, password, otp } = req.body
    if (!name?.trim() || !phone?.trim() || !password?.trim() || !otp?.trim()) {
      res.status(400).json({ error: 'Name, phone, password, and OTP are required' })
      return
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' })
      return
    }

    const user = await User.findOne({ phone: phone.trim() })
    if (!user) {
      res.status(400).json({ error: 'No OTP request found. Please request OTP first.' })
      return
    }
    if (user.otp !== otp.trim()) {
      res.status(400).json({ error: 'Invalid OTP' })
      return
    }
    if (!user.otpExpires || user.otpExpires < new Date()) {
      res.status(400).json({ error: 'OTP has expired. Please request a new one.' })
      return
    }

    if (email?.trim()) {
      const emailUser = await User.findOne({ email: email.toLowerCase().trim(), _id: { $ne: user._id } })
      if (emailUser) {
        res.status(409).json({ error: 'Email already registered' })
        return
      }
    }

    user.name = name.trim()
    user.password = password
    if (email?.trim()) user.email = email.toLowerCase().trim()
    user.otp = undefined
    user.otpExpires = undefined
    await user.save()

    const token = jwt.sign(
      { userId: user._id, email: user.email || '', phone: user.phone, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' },
    )
    res.status(201).json({
      token,
      user: {
        id: user._id,
        phone: user.phone,
        email: user.email || '',
        name: user.name,
        role: user.role,
        hasSeenOnboarding: user.hasSeenOnboarding,
        unlockedGuides: user.unlockedGuides,
      },
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to sign up' })
  }
})

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password?.trim()) {
      res.status(400).json({ error: 'Email/phone and password are required' })
      return
    }
    const user = await User.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { phone: email.trim() },
      ],
    })
    if (!user) {
      res.status(401).json({ error: 'Invalid email/phone or password' })
      return
    }
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email/phone or password' })
      return
    }
    const token = jwt.sign(
      { userId: user._id, email: user.email || '', phone: user.phone, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' },
    )
    res.json({
      token,
      user: {
        id: user._id,
        phone: user.phone,
        email: user.email || '',
        name: user.name,
        role: user.role,
        hasSeenOnboarding: user.hasSeenOnboarding,
        unlockedGuides: user.unlockedGuides,
      },
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to log in' })
  }
})

router.get('/me', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role: string; name: string }
    const user = await User.findById(decoded.userId)
    res.json({
      user: {
        id: decoded.userId,
        phone: user?.phone || '',
        email: decoded.email,
        name: decoded.name,
        role: decoded.role,
        hasSeenOnboarding: user ? user.hasSeenOnboarding : true,
        unlockedGuides: user?.unlockedGuides || [],
      },
    })
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

router.post('/onboard', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const { selectedIds } = req.body

    const user = await User.findById(decoded.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }

    const ids = Array.isArray(selectedIds) ? selectedIds : []
    user.selectedBusinesses = ids
    user.hasSeenOnboarding = true
    user.freeGuideAwarded = true

    if (ids.length > 0) {
      user.awardedGuide = pickRandom(ids)
    } else {
      const allGuides = await Guide.find().select('id name')
      if (allGuides.length > 0) {
        user.awardedGuide = pickRandom(allGuides.map(g => g.id))
      }
    }

    if (user.awardedGuide && !user.unlockedGuides.includes(user.awardedGuide)) {
      user.unlockedGuides.push(user.awardedGuide)
    }

    await user.save()

    let awardedGuideName = ''
    if (user.awardedGuide) {
      const guide = await Guide.findOne({ id: user.awardedGuide }).select('name')
      if (guide) awardedGuideName = guide.name
    }

    res.json({
      success: true,
      awardedGuide: user.awardedGuide,
      awardedGuideName,
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to complete onboarding' })
  }
})

router.post('/change-password', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const { currentPassword, newPassword } = req.body
    if (!currentPassword?.trim() || !newPassword?.trim()) {
      res.status(400).json({ error: 'Current password and new password are required' })
      return
    }
    if (newPassword.length < 6) {
      res.status(400).json({ error: 'New password must be at least 6 characters' })
      return
    }
    const user = await User.findById(decoded.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }
    const isMatch = await user.comparePassword(currentPassword)
    if (!isMatch) {
      res.status(400).json({ error: 'Current password is incorrect' })
      return
    }
    user.password = newPassword
    await user.save()
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to change password' })
  }
})

export default router
```

## File: client/src/App.tsx
```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './components/AuthContext'
import { Header } from './components/Header'
import { ScrollToTop } from './components/ScrollToTop'
import { BusinessSelectDialog } from './components/BusinessSelectDialog'
import { ToastContainer } from './components/Toast'
import { MobileTabBar } from './components/MobileTabBar'
import { HomePage } from './pages/HomePage'
import { GuidesPage } from './pages/GuidesPage'
import { GuideDetailPage } from './pages/GuideDetailPage'
import { QAPage } from './pages/QAPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { AdminPage } from './pages/AdminPage'
import { GuideEditPage } from './pages/GuideEditPage'

function AppContent() {
  const { user, loading } = useAuth()
  const showOnboarding = !loading && user && !user.hasSeenOnboarding && user.role !== 'admin'

  return (
    <div className="app-wrapper">
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guide/:guideId" element={<GuideDetailPage />} />
          <Route path="/qa" element={<QAPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/guide/:guideId" element={<GuideEditPage />} />
        </Routes>
      </div>
      <MobileTabBar />
      {showOnboarding && <BusinessSelectDialog onComplete={() => {}} />}
      <ToastContainer />
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">BizGuides</div>
            <p>Empowering Nigerian entrepreneurs with step-by-step business guides. Start small, win big.</p>
          </div>
          <div className="footer-col">
            <h4>Pages</h4>
            <a href="/">Home</a>
            <a href="/guides">Guides</a>
            <a href="/qa">Q&A</a>
            <a href="/profile">Profile</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="mailto:hello@bizguides.ng">Contact Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} BizGuides. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}
```

## File: client/src/index.css
```css
:root {
  --gold: #FFD700;
  --gold-light: #FFF9D6;
  --gold-dark: #B8960C;
  --green: #008751;
  --green-dark: #006437;
  --green-light: #E8F5EE;
  --bg: #0D0D0D;
  --bg-surface: #F7F7F5;
  --card-bg: #FFFFFF;
  --text-primary: #111111;
  --text-secondary: #555555;
  --text-muted: #999999;
  --border: #E5E5E5;
  --border-strong: #CCCCCC;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.10);
  --shadow-lg: 0 12px 40px rgba(0,0,0,0.15);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg-surface);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}

#root {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  cursor: pointer;
  border: none;
  font-family: inherit;
}

input, textarea {
  font-family: inherit;
}

/* ============ LAYOUT ============ */
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.main-content {
  flex: 1;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  opacity: 0;
  animation: page-fade-in 0.3s ease forwards;
}

/* ============ HEADER ============ */
.site-header {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.header-logo .logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--green), var(--green-dark));
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  color: var(--gold);
  font-family: 'Sora', sans-serif;
  font-weight: 800;
}

.header-logo .logo-text {
  font-family: 'Sora', sans-serif;
  font-size: 19px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}

.header-logo .logo-tagline {
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 400;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.header-nav a,
.header-nav button {
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  transition: all 0.2s;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

.header-nav a:hover,
.header-nav button:hover {
  background: #F5F5F5;
  color: var(--text-primary);
}

.header-nav a.active,
.header-nav button.active {
  background: var(--green-light);
  color: var(--green-dark);
  font-weight: 600;
}

.header-nav a svg,
.header-nav button svg {
  width: 18px;
  height: 18px;
}

.btn-signin {
  background: var(--gold);
  color: #111;
  font-weight: 700;
  border-radius: 100px;
  padding: 8px 18px;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-signin:hover {
  background: var(--gold-dark);
  color: #fff;
}

/* ============ HERO ============ */
.hero {
  position: relative;
  min-height: 88vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--bg);
}

.hero-bg-image {
  position: absolute;
  inset: 0;
  background-image: url('https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=1800&fit=crop&q=80');
  background-size: cover;
  background-position: center 30%;
  opacity: 0.35;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(13,13,13,0.92) 0%, rgba(0,100,55,0.4) 60%, rgba(13,13,13,0.85) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 120px 24px 80px;
  width: 100%;
}

.hero-eyebrow {
  display: inline-flex;
  background: rgba(255,215,0,0.15);
  border: 1px solid rgba(255,215,0,0.4);
  color: var(--gold);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.5px;
  padding: 8px 16px;
  border-radius: 100px;
  margin-bottom: 28px;
}

.hero-content h1 {
  font-family: 'Sora', sans-serif;
  font-size: clamp(44px, 7vw, 80px);
  font-weight: 800;
  color: #fff;
  letter-spacing: -2px;
  line-height: 1.05;
  margin-bottom: 20px;
  max-width: 700px;
}

.hero-accent {
  color: var(--gold);
  display: block;
}

.hero-content p {
  font-size: 18px;
  color: rgba(255,255,255,0.72);
  max-width: 520px;
  line-height: 1.65;
  margin-bottom: 36px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 48px;
}

.hero-cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  background: var(--gold);
  color: #111;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--radius-md);
  transition: all 0.25s;
}

.hero-cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(255,215,0,0.35);
}

.hero-cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 28px;
  background: rgba(255,255,255,0.1);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.2);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 600;
  transition: all 0.25s;
}

.hero-cta-secondary:hover {
  background: rgba(255,255,255,0.18);
}

.hero-stats {
  display: flex;
  gap: 20px;
  color: rgba(255,255,255,0.6);
  font-size: 13px;
  font-weight: 500;
}

.hero-stat span {
  display: block;
  color: #fff;
  font-family: 'Sora', sans-serif;
  font-size: 22px;
  font-weight: 700;
}

.hero-stat-divider {
  width: 1px;
  height: 36px;
  background: rgba(255,255,255,0.15);
}

@media (max-width: 768px) {
  .hero-content {
    padding: 90px 20px 60px;
  }
  .hero-actions {
    flex-direction: column;
  }
  .hero-actions a,
  .hero-actions button {
    width: 100%;
  }
}

/* ============ FEATURE STRIP ============ */
.feature-strip {
  background: var(--text-primary);
  padding: 40px 0;
}

.feature-strip-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.feature-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.feature-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.feature-item strong {
  display: block;
  color: #fff;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 2px;
}

.feature-item p {
  color: rgba(255,255,255,0.55);
  font-size: 13px;
  line-height: 1.5;
}

@media (max-width: 900px) {
  .feature-strip-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .feature-strip-grid {
    grid-template-columns: 1fr;
  }
}

/* ============ SECTION ============ */
.section {
  padding: 80px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--green);
  margin-bottom: 12px;
  display: block;
}

.section-header h2 {
  font-family: 'Sora', sans-serif;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.section-header p {
  font-size: 16px;
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto;
}

/* ============ GUIDE GRID (HOME) ============ */
.guide-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.guide-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s, box-shadow 0.25s;
}

.guide-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.guide-card:hover .card-image {
  transform: scale(1.05);
}

.card-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%);
}

.card-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 100px;
  background: var(--green);
}

.card-body {
  padding: 20px;
}

.card-body h3 {
  font-family: 'Sora', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.card-body p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.card-sections {
  font-size: 12px;
  color: var(--text-muted);
}

.card-cta {
  font-size: 13px;
  font-weight: 600;
  color: var(--green);
}

/* ============ PICK CARD ============ */
.pick-card {
  display: flex;
  gap: 20px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-left: 4px solid var(--green);
  border-radius: var(--radius-lg);
  padding: 20px;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.25s;
  margin-bottom: 40px;
}

.pick-card:hover {
  box-shadow: var(--shadow-md);
}

.pick-image {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-md);
  object-fit: cover;
  flex-shrink: 0;
  background: #F5F5F5;
}

.pick-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--green);
}

.pick-name {
  font-family: 'Sora', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
}

.pick-capital {
  font-size: 13px;
  color: var(--text-muted);
}

/* ============ GUIDES LIST PAGE ============ */
.guides-list-hero {
  position: relative;
  background: var(--bg);
  padding: 80px 24px 60px;
  text-align: center;
  overflow: hidden;
}

.guides-list-hero-bg {
  position: absolute;
  inset: 0;
  background-image: url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&fit=crop&q=70');
  background-size: cover;
  background-position: center;
  opacity: 0.2;
}

.guides-list-hero-content {
  position: relative;
  z-index: 2;
}

.guides-list-hero h1 {
  font-family: 'Sora', sans-serif;
  font-size: 42px;
  font-weight: 800;
  color: #fff;
  letter-spacing: -1px;
}

.guides-list-hero p {
  font-size: 16px;
  color: rgba(255,255,255,0.65);
  max-width: 460px;
  margin: 8px auto 0;
}

.guides-list-hero .section-eyebrow {
  color: var(--gold);
}

/* ============ GUIDE DETAIL ============ */
.detail-hero {
  position: relative;
  height: 340px;
  background-image: var(--guide-image);
  background-size: cover;
  background-position: center;
  background-color: #2a2a2a;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.detail-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%);
}

.detail-hero-content {
  position: relative;
  z-index: 2;
  padding-bottom: 36px;
  width: 100%;
}

.detail-hero-content h1 {
  font-family: 'Sora', sans-serif;
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 800;
  color: #fff;
  letter-spacing: -1px;
}

.back-link-white {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(255,255,255,0.7);
  font-size: 14px;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: 16px;
  transition: color 0.2s;
}

.back-link-white:hover {
  color: #fff;
}

.detail-meta-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.detail-meta-pill {
  background: rgba(255,255,255,0.15);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  padding: 5px 14px;
  border-radius: 100px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.2);
}

.video-section {
  margin: 24px 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  max-width: 640px;
}

.video-container {
  width: 100%;
  height: 320px;
  background: var(--card-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.video-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-container .play-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
  transition: background 0.3s;
}

.video-container:hover .play-overlay {
  background: rgba(0,0,0,0.45);
}

.video-container .play-btn {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
}

.video-container .video-label {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.video-container .video-sublabel {
  font-size: 14px;
  color: rgba(255,255,255,0.8);
}

.video-frame {
  width: 100%;
  height: 320px;
  border: none;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 32px;
  padding-bottom: 64px;
}

.content-main {
  min-width: 0;
}

.content-sidebar {
  min-width: 0;
}

/* Steps */
.steps-section h2 {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 24px;
}

.step-card {
  padding: 24px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 16px;
  transition: border-color 0.2s;
}

.step-card:hover {
  border-color: var(--gold);
}

.step-card .step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--gold-light);
  color: var(--green-dark);
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
}

.step-card h4 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.step-card p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.step-image {
  width: 100%;
  max-height: 240px;
  object-fit: cover;
  border-radius: 10px;
  margin-top: 12px;
}

.content-image {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 12px;
  margin: 24px 0;
}

.content-text {
  font-size: 16px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.content-video {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
  margin: 24px 0;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
}

.content-video iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.video-preview {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  background: #000;
  margin-top: 8px;
}

.video-preview iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.video-container .play-btn .play-triangle {
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 14px 0 14px 24px;
  border-color: transparent transparent transparent var(--text-primary);
  margin-left: 4px;
}

/* ============ SIDEBAR CARD ============ */
.sidebar-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 88px;
}

.sidebar-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.sidebar-card-body {
  padding: 24px;
}

.sidebar-card h3 {
  font-family: 'Sora', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.sidebar-card p {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 16px;
}

.price {
  font-family: 'Sora', sans-serif;
  font-size: 32px;
  font-weight: 800;
  color: var(--green);
  margin-bottom: 2px;
}

.price-sub {
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 400;
}

.btn-unlock {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, var(--green), var(--green-dark));
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--radius-md);
  font-family: 'Sora', sans-serif;
  transition: all 0.25s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}

.btn-unlock:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0,135,81,0.35);
}

.unlocked-content {
  padding: 0;
}

.unlocked-content h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--green);
  margin-bottom: 16px;
}

.unlocked-list {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.8;
  white-space: pre-line;
}

/* ============ BUTTONS ============ */
.btn-primary {
  width: 100%;
  height: 48px;
  border-radius: 10px;
  background: var(--green);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: var(--green-dark);
  box-shadow: 0 4px 16px rgba(0, 135, 81, 0.3);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

.btn-secondary {
  width: 100%;
  height: 48px;
  border-radius: 10px;
  background: var(--gold);
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: var(--gold-dark);
  color: #fff;
}

.btn-auth {
  width: 100%;
  height: 50px;
  background: linear-gradient(135deg, var(--green), var(--green-dark));
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--radius-md);
  font-family: 'Sora', sans-serif;
  letter-spacing: 0.2px;
  transition: all 0.25s;
}

.btn-auth:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0,135,81,0.35);
}

.btn-auth:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* ============ FULL CONTENT DIVIDER ============ */
.full-content-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 40px 0;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--green);
}

.full-content-divider::before,
.full-content-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--border));
}

.full-content-divider::after {
  background: linear-gradient(to left, transparent, var(--border));
}

/* ============ FORM INPUTS ============ */
.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 6px;
  letter-spacing: 0.2px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 15px;
  color: var(--text-primary);
  background: var(--card-bg);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group textarea {
  height: auto;
  padding: 12px 16px;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(0,135,81,0.12);
}

/* ============ DIALOG ============ */
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.dialog {
  background: var(--card-bg);
  border-radius: var(--radius-xl);
  padding: 32px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 60px rgba(0,0,0,0.25);
}

.dialog h3 {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.dialog .dialog-sub {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.dialog .dialog-price {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.dialog-select {
  max-width: 640px;
}

.dialog-awarded {
  max-width: 420px;
  text-align: center;
}

.dialog-awarded .dialog-sub {
  margin-bottom: 24px;
}

.dialog-error {
  font-size: 13px;
  color: #e53935;
  background: #FFEBEE;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 40px;
}

.password-toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  transition: color 0.2s, background 0.2s;
}

.password-toggle:hover {
  color: var(--text-primary);
  background: rgba(0,0,0,0.05);
}

.password-toggle svg {
  width: 20px;
  height: 20px;
}

.form-row {
  display: flex;
  gap: 12px;
}

.form-row .form-group {
  flex: 1;
}

.btn-processing {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--gold-dark);
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ============ AUTH PAGES ============ */
.auth-page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100dvh;
}

.auth-visual {
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&fit=crop&q=80');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
}

.auth-visual-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,100,55,0.92), rgba(0,0,0,0.4));
}

.auth-visual-content {
  position: relative;
  z-index: 2;
  padding: 48px;
  color: #fff;
}

.auth-visual-logo {
  font-family: 'Sora', sans-serif;
  font-size: 28px;
  font-weight: 800;
  color: var(--gold);
  margin-bottom: 16px;
}

.auth-visual-content p {
  font-size: 20px;
  font-style: italic;
  color: rgba(255,255,255,0.85);
  max-width: 360px;
}

.auth-form-side {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-surface);
  padding: 40px 24px;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-lg);
}

.auth-card h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  letter-spacing: -0.5px;
}

.auth-card .auth-sub {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.auth-card .form-group {
  margin-bottom: 16px;
}

.auth-card .form-group label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.auth-card .form-group input {
  width: 100%;
  height: 48px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  padding: 0 14px;
  font-size: 15px;
  color: var(--text-primary);
  background: var(--card-bg);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.auth-card .form-group input:focus {
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(0,135,81,0.12);
}

.auth-card .password-wrapper input {
  padding-right: 40px;
}

.auth-card .password-toggle {
  right: 10px;
}

.auth-card .auth-error {
  font-size: 13px;
  color: #e53935;
  background: #FFEBEE;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.auth-card .auth-footer {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: var(--text-muted);
}

.auth-card .auth-footer a {
  color: var(--green);
  font-weight: 600;
  cursor: pointer;
}

.auth-card .auth-footer a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .auth-page {
    grid-template-columns: 1fr;
  }
  .auth-visual {
    display: none;
  }
}

/* ============ FOOTER ============ */
.site-footer {
  background: var(--text-primary);
  padding-top: 64px;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 48px;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 48px;
}

.footer-logo {
  font-family: 'Sora', sans-serif;
  font-size: 24px;
  font-weight: 800;
  color: var(--gold);
  margin-bottom: 8px;
}

.footer-brand p {
  color: rgba(255,255,255,0.5);
  font-size: 14px;
  line-height: 1.6;
  max-width: 320px;
}

.footer-col h4 {
  color: #fff;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.footer-col a {
  display: block;
  color: rgba(255,255,255,0.5);
  font-size: 14px;
  padding: 4px 0;
  transition: color 0.2s;
}

.footer-col a:hover {
  color: var(--gold);
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 20px 24px;
  font-size: 13px;
  color: rgba(255,255,255,0.35);
  text-align: center;
}

/* ============ QA PAGE ============ */
.qa-page-header {
  padding: 40px 0 8px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.qa-page-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.5px;
}

.qa-page-header p {
  font-size: 16px;
  color: var(--text-muted);
  margin-top: 4px;
}

.btn-ask {
  padding: 12px 24px;
  border-radius: 10px;
  background: var(--gold);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  white-space: nowrap;
}

.btn-ask:hover {
  background: var(--gold-dark);
  color: #fff;
}

.qa-list {
  padding: 24px 0 64px;
}

.qa-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 16px;
}

.qa-card .qa-user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.qa-card .qa-user .avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--gold-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.qa-card .qa-user .avatar svg {
  width: 18px;
  height: 18px;
  color: var(--gold-dark);
}

.qa-card .qa-user .user-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.qa-card .qa-question {
  font-size: 16px;
  color: var(--text-primary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.qa-reply {
  background: #F5F5F5;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.qa-reply:last-child {
  margin-bottom: 12px;
}

.btn-reply {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.2s;
}

.btn-reply:hover {
  background: #F5F5F5;
  color: var(--text-secondary);
}

.reply-input-area {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.reply-input-area textarea {
  width: 100%;
  height: 80px;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px;
  font-size: 14px;
  resize: none;
  outline: none;
}

.reply-input-area textarea:focus {
  border-color: var(--gold);
}

.reply-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.btn-cancel {
  background: none;
  font-size: 14px;
  color: var(--text-muted);
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #F5F5F5;
}

/* ============ QA & RATING SECTIONS ============ */
.interaction-section {
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.interaction-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.interaction-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
}

.interaction-card h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.interaction-card textarea {
  width: 100%;
  height: 100px;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 12px;
  font-size: 14px;
  resize: none;
  outline: none;
  transition: border-color 0.2s;
}

.interaction-card textarea:focus {
  border-color: var(--gold);
}

.btn-submit {
  width: 100%;
  height: 40px;
  border-radius: 8px;
  background: var(--gold);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  margin-top: 12px;
  transition: all 0.2s;
}

.btn-submit:hover {
  background: var(--gold-dark);
  color: #fff;
}

.btn-submit:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.stars {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.stars button {
  background: none;
  font-size: 28px;
  color: var(--border);
  transition: color 0.15s;
  line-height: 1;
  padding: 2px;
}

.stars button.active {
  color: var(--gold);
}

.stars button:hover {
  color: var(--gold);
}

.btn-rate {
  width: 100%;
  height: 40px;
  border-radius: 8px;
  background: var(--green);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-rate:hover {
  background: var(--green-dark);
}

.btn-rate:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.rating-submitted {
  font-size: 15px;
  font-weight: 600;
  color: var(--green);
  text-align: center;
  padding: 8px;
}

/* ============ PROFILE PAGE ============ */
.profile-header-section {
  padding: 48px 0 0;
  text-align: center;
}

.profile-avatar {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  box-shadow: 0 4px 16px rgba(255, 215, 0, 0.3);
}

.profile-avatar svg {
  width: 44px;
  height: 44px;
  color: var(--text-primary);
}

.profile-name {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.profile-subtitle {
  font-size: 15px;
  color: var(--text-muted);
  margin-bottom: 40px;
}

.profile-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding-bottom: 64px;
}

.profile-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
}

.profile-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.unlocked-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
}

.unlocked-item svg {
  width: 20px;
  height: 20px;
  color: var(--green);
  flex-shrink: 0;
}

.unlocked-item span {
  font-size: 14px;
  color: var(--text-primary);
}

.empty-state {
  text-align: center;
  padding: 24px 0;
  color: var(--text-muted);
}

.empty-state svg {
  width: 32px;
  height: 32px;
  margin-bottom: 8px;
  opacity: 0.4;
}

.empty-state p {
  font-size: 14px;
}

.about-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* ============ PASSWORD SECTION ============ */
.password-section {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.password-section h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.password-section .form-group {
  margin-bottom: 14px;
}

.password-section .form-group label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.password-section .form-group input {
  width: 100%;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  color: var(--text-primary);
  background: var(--card-bg);
}

.password-section .form-group input:focus {
  border-color: var(--gold);
}

.password-section .password-wrapper input {
  padding-right: 36px;
}

.password-section .password-toggle {
  right: 6px;
}

.password-section .success-msg {
  font-size: 13px;
  color: var(--green);
  background: #E8F5E9;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 14px;
}

.password-section .error-msg {
  font-size: 13px;
  color: #e53935;
  background: #FFEBEE;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 14px;
}

.btn-settings {
  padding: 10px 24px;
  border-radius: 8px;
  background: var(--gold);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  transition: all 0.2s;
}

.btn-settings:hover {
  background: var(--gold-dark);
  color: #fff;
}

.btn-settings:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-settings-logout {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  background: transparent;
  border: 1px solid var(--border);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.btn-settings-logout:hover {
  background: #fde8e8;
  border-color: #e53935;
  color: #e53935;
}

/* ============ ADMIN PAGE ============ */
.admin-page {
  padding: 32px 0 64px;
}

.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
}

.admin-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}

.btn-add {
  padding: 10px 20px;
  border-radius: 8px;
  background: var(--green);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.btn-add:hover {
  background: var(--green-dark);
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}

.admin-table th,
.admin-table td {
  text-align: left;
  padding: 12px 16px;
  font-size: 14px;
}

.admin-table th {
  background: #F5F5F5;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.admin-table td {
  color: var(--text-primary);
  border-top: 1px solid var(--border);
}

.admin-table tr:hover td {
  background: #F5F5F5;
}

.admin-table .actions {
  display: flex;
  gap: 8px;
}

.btn-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  transition: all 0.2s;
}

.btn-icon:hover {
  background: #F5F5F5;
}

.btn-icon.edit:hover {
  background: #E3F2FD;
  color: #1565C0;
}

.btn-icon.delete:hover {
  background: #FFEBEE;
  color: #C62828;
}

/* Admin form (dialog) */
.admin-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.admin-form .form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.admin-form label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.admin-form input,
.admin-form textarea,
.admin-form select {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
  color: var(--text-primary);
  background: var(--card-bg);
}

.admin-form input,
.admin-form select {
  height: 40px;
  padding: 0 12px;
}

.admin-form textarea {
  padding: 10px 12px;
  resize: vertical;
  min-height: 80px;
}

.admin-form input:focus,
.admin-form textarea:focus,
.admin-form select:focus {
  border-color: var(--gold);
}

.steps-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-editor-row {
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 8px;
  align-items: start;
}

.step-editor-row input,
.step-editor-row textarea {
  padding: 8px 10px;
  font-size: 13px;
}

.step-editor-row textarea {
  min-height: 36px;
  height: 36px;
}

.step-editor-row input[type="text"],
.step-editor-row input:not([type]) {
  width: 100%;
  margin-bottom: 6px;
}

.btn-remove-step {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  color: var(--text-muted);
  transition: all 0.2s;
  flex-shrink: 0;
}

.btn-remove-step:hover {
  background: #FFEBEE;
  color: #C62828;
}

.btn-add-step {
  padding: 8px 16px;
  border-radius: 6px;
  background: #F5F5F5;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  transition: all 0.2s;
}

.btn-add-step:hover {
  background: var(--border);
}

/* Admin form sections */
.form-section {
  margin-bottom: 24px;
}

.form-section-header {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}

.form-section-desc {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.image-preview {
  width: 100%;
  height: 140px;
  border-radius: 8px;
  object-fit: cover;
  margin-top: 8px;
  background: #F5F5F5;
}

.color-input-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0 12px;
  background: var(--card-bg);
}

.color-input-wrapper input[type="color"] {
  width: 28px;
  height: 28px;
  border: none;
  padding: 0;
  cursor: pointer;
  background: none;
  border-radius: 4px;
}

.color-input-wrapper .color-value {
  font-size: 13px;
  color: var(--text-muted);
  font-family: 'SF Mono', 'Fira Code', monospace;
}

/* ============ ONBOARDING DIALOG ============ */
.awarded-badge {
  display: inline-block;
  background: var(--gold);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 6px 16px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.awarded-image {
  width: 100%;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
}

.awarded-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dialog-awarded .btn-auth {
  margin-top: 4px;
}

.awarded-meta {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 24px;
}

.awarded-meta span {
  font-size: 13px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
}

.business-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 20px 0;
}

.business-option {
  position: relative;
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 16px 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
}

.business-option:hover {
  border-color: var(--gold);
  background: var(--gold-light);
}

.business-option.selected {
  border-color: var(--gold);
  background: var(--gold-light);
}

.business-option-check {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  color: var(--green);
}

.business-option-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin: 0 auto 8px;
}

.business-option-icon img {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: cover;
}

.business-option-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.business-option-capital {
  font-size: 12px;
  color: var(--green);
  font-weight: 500;
}

.business-option-check .check-icon {
  font-size: 18px;
}

.btn-skip {
  display: block;
  width: 100%;
  height: 44px;
  border-radius: 10px;
  background: none;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  margin-top: 8px;
}

.btn-skip:hover {
  color: var(--text-secondary);
  background: #F5F5F5;
}

.btn-skip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.field-error {
  font-size: 13px;
  color: #e53935;
  margin-bottom: 8px;
}

/* ============ OTP ============ */
.otp-row {
  display: flex;
  gap: 8px;
}

.otp-row input {
  flex: 1;
}

.btn-resent-otp {
  height: 44px;
  padding: 0 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card-bg);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s, background 0.2s;
}

.btn-resent-otp:hover {
  border-color: var(--gold);
  background: var(--gold-light);
}

/* ============ CONFIRM DIALOG ============ */
.confirm-dialog {
  max-width: 380px;
  text-align: center;
}

.confirm-dialog h3 {
  margin-bottom: 8px;
}

.confirm-message {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.5;
}

.confirm-dialog .dialog-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

/* ============ TOAST SYSTEM ============ */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toast {
  background: var(--text-primary);
  color: #fff;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 340px;
  animation: toast-in 0.3s ease forwards;
}

.toast-success {
  border-left: 4px solid var(--green);
}

.toast-error {
  border-left: 4px solid #e53935;
}

.toast-info {
  border-left: 4px solid var(--gold);
}

@keyframes toast-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ============ PAGE TRANSITIONS ============ */
@keyframes page-fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ============ SKELETON LOADING ============ */
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.4s infinite;
  border-radius: 4px;
}

@keyframes skeleton-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.skeleton-image {
  height: 200px;
  width: 100%;
}

.skeleton-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-title {
  height: 20px;
  width: 70%;
}

.skeleton-line {
  height: 14px;
  width: 100%;
}

.skeleton-line-short {
  height: 14px;
  width: 50%;
}

.loading-text {
  text-align: center;
  padding: 48px 0;
  color: var(--text-muted);
  font-size: 15px;
}

/* ============ ICON UTILITIES ============ */
.nav-icon {
  font-size: 16px;
  line-height: 1;
}

.section-icon {
  font-size: 16px;
  margin-right: 6px;
  vertical-align: middle;
}

.btn-icon-img {
  font-size: 16px;
  margin-right: 6px;
  vertical-align: middle;
}

.avatar-icon {
  font-size: 22px;
}

.empty-icon {
  font-size: 40px;
  display: block;
  margin-bottom: 12px;
}

.back-arrow {
  font-size: 16px;
  margin-right: 4px;
}

.check-icon {
  font-size: 16px;
}

/* ============ MOBILE TAB BAR ============ */
@media (min-width: 769px) {
  .mobile-tab-bar {
    display: none;
  }
}

@media (max-width: 768px) {
  .header-nav {
    display: none;
  }

  .mobile-tab-bar {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--card-bg);
    border-top: 1px solid var(--border);
    z-index: 200;
  }

  .mobile-tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px 4px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-muted);
    text-decoration: none;
    gap: 2px;
  }

  .mobile-tab-item.active {
    color: var(--green);
  }

  .tab-icon {
    font-size: 22px;
  }

  .main-content {
    padding-bottom: 72px;
  }
}

/* ============ RESPONSIVE ============ */
@media (max-width: 768px) {
  .page-container {
    padding: 0 16px;
  }

  .header-inner {
    padding: 0 16px;
  }

  .header-logo .logo-tagline {
    display: none;
  }

  .hero-content h1 {
    font-size: clamp(32px, 10vw, 44px);
  }

  .hero-content p {
    font-size: 16px;
  }

  .section-header h2 {
    font-size: clamp(24px, 6vw, 32px);
  }

  .content-grid {
    grid-template-columns: 1fr;
  }

  .interaction-grid {
    grid-template-columns: 1fr;
  }

  .profile-grid {
    grid-template-columns: 1fr;
  }

  .footer-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .qa-page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .header-nav a span,
  .header-nav button span {
    display: none;
  }

  .header-nav a,
  .header-nav button {
    padding: 8px 10px;
  }
}

@media (max-width: 600px) {
  .business-grid {
    grid-template-columns: 1fr;
  }
}
```
