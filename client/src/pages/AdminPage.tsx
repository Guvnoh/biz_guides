import { useState, useEffect } from 'react'
import { api } from '../api'
import { BusinessGuide } from '../data/guides'
import { Icons } from '../components/Icons'
import { useAuth } from '../components/AuthContext'

interface GuideForm {
  id: string
  name: string
  icon: string
  imageUrl: string
  minCapital: string
  color: string
  videoUrl: string
  lockedContent: string
  steps: { title: string; content: string }[]
}

const emptyForm: GuideForm = {
  id: '', name: '', icon: 'restaurant', imageUrl: '', minCapital: '', color: '#E53935',
  videoUrl: '', lockedContent: '', steps: [{ title: '', content: '' }],
}

const iconOptions = [
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'ac_unit', label: 'Frozen' },
  { value: 'payments', label: 'POS' },
  { value: 'water_drop', label: 'Water' },
  { value: 'phone_android', label: 'Phone' },
  { value: 'flight', label: 'Import' },
]

export function AdminPage() {
  const { user } = useAuth()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [showDialog, setShowDialog] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<GuideForm>(emptyForm)
  const [saving, setSaving] = useState(false)

  const loadGuides = async () => {
    try { setGuides(await api.getGuides()) } catch { }
  }

  useEffect(() => { loadGuides() }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowDialog(true)
  }

  const openEdit = (guide: BusinessGuide) => {
    setEditingId(guide.id)
    setForm({
      id: guide.id,
      name: guide.name,
      icon: guide.icon,
      imageUrl: guide.imageUrl || '',
      minCapital: guide.minCapital,
      color: guide.color,
      videoUrl: guide.videoUrl,
      lockedContent: guide.lockedContent,
      steps: guide.steps.map((s) => ({ title: s.title, content: s.content })),
    })
    setShowDialog(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = {
        name: form.name, icon: form.icon, imageUrl: form.imageUrl, minCapital: form.minCapital,
        color: form.color, videoUrl: form.videoUrl, lockedContent: form.lockedContent,
        steps: form.steps.filter((s) => s.title.trim()),
      }
      if (editingId) {
        await api.updateGuide(editingId, payload)
      } else {
        await api.createGuide({ id: form.id, ...payload })
      }
      setShowDialog(false)
      await loadGuides()
    } catch { } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this guide permanently?')) return
    try {
      await api.deleteGuide(id)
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
          <button className="btn-add" onClick={openCreate}>
            <Icons.Add style={{ width: 18, height: 18 }} />
            New Guide
          </button>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Capital</th>
              <th>Steps</th>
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
                <td>{g.steps.length}</td>
                <td>
                  <div className="actions">
                    <button className="btn-icon edit" onClick={() => openEdit(g)} title="Edit">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                      </svg>
                    </button>
                    <button className="btn-icon delete" onClick={() => handleDelete(g.id)} title="Delete">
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

      {showDialog && (
        <div className="dialog-overlay" onClick={() => !saving && setShowDialog(false)}>
          <div className="dialog" style={{ maxWidth: 600 }} onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? 'Edit Guide' : 'New Guide'}</h3>
            <div style={{ height: 16 }} />

            <div className="admin-form">
              {!editingId && (
                <div className="form-group">
                  <label>ID (unique, no spaces)</label>
                  <input
                    placeholder="e.g. my-business"
                    value={form.id}
                    onChange={(e) => setForm({ ...form, id: e.target.value })}
                  />
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    placeholder="Business name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Icon</label>
                  <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                    {iconOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image URL (Unsplash or similar)</label>
                <input
                  placeholder="https://images.unsplash.com/..."
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                />
                {form.imageUrl && (
                  <img
                    src={form.imageUrl}
                    alt="preview"
                    style={{ width: '100%', height: 120, borderRadius: 8, objectFit: 'cover', marginTop: 8, background: 'var(--surface-light)' }}
                    onError={(e) => { (e.target as HTMLImageElement).style.border = '2px solid #e53935' }}
                  />
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Min Capital</label>
                  <input
                    placeholder="e.g. ₦100k"
                    value={form.minCapital}
                    onChange={(e) => setForm({ ...form, minCapital: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Color</label>
                  <input
                    type="color"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>YouTube Video ID</label>
                <input
                  placeholder="e.g. fQTDw8UpQq4"
                  value={form.videoUrl}
                  onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Steps</label>
                <div className="steps-editor">
                  {form.steps.map((step, i) => (
                    <div key={i} className="step-editor-row">
                      <input
                        placeholder="Title"
                        value={step.title}
                        onChange={(e) => {
                          const s = [...form.steps]
                          s[i].title = e.target.value
                          setForm({ ...form, steps: s })
                        }}
                      />
                      <textarea
                        placeholder="Content"
                        value={step.content}
                        onChange={(e) => {
                          const s = [...form.steps]
                          s[i].content = e.target.value
                          setForm({ ...form, steps: s })
                        }}
                      />
                      <button
                        className="btn-remove-step"
                        onClick={() => setForm({ ...form, steps: form.steps.filter((_, j) => j !== i) })}
                        disabled={form.steps.length <= 1}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  <button className="btn-add-step" onClick={() => setForm({ ...form, steps: [...form.steps, { title: '', content: '' }] })}>
                    <Icons.Add style={{ width: 16, height: 16 }} />
                    Add Step
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Locked Content</label>
                <textarea
                  rows={4}
                  placeholder="Items available after payment..."
                  value={form.lockedContent}
                  onChange={(e) => setForm({ ...form, lockedContent: e.target.value })}
                />
              </div>
            </div>

            <div className="dialog-actions">
              <button className="btn-cancel" onClick={() => setShowDialog(false)}>Cancel</button>
              <button className="btn-auth" style={{ width: 'auto', padding: '0 24px', height: 40 }} disabled={saving} onClick={handleSave}>
                {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
