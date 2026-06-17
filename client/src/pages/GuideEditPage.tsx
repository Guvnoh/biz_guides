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
            onChange={(e) => updateBlock(i, { type: e.target.value as 'text' | 'image' | 'video' | 'heading' })}
          >
            <option value="text">Text</option>
            <option value="heading">Heading</option>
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
          ) : block.type === 'heading' ? (
            <input
              placeholder="Enter heading text..."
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
