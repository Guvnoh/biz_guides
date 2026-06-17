import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { QaItem } from '../data/guides'
import { useAuth } from '../components/AuthContext'

export function QAPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState<QaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showDialog, setShowDialog] = useState(false)
  const [newQuestion, setNewQuestion] = useState('')
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({})
  const [showReplyFor, setShowReplyFor] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
      return
    }
    loadItems()
  }, [user, navigate])

  const loadItems = async () => {
    try {
      setItems(await api.getQaItems())
    } catch { } finally {
      setLoading(false)
    }
  }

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
        {user ? (
          <button className="btn-ask" onClick={() => setShowDialog(true)}>
            <span className="btn-icon-img">{'➕'}</span>
            Ask Question
          </button>
        ) : (
          <div className="qa-signin-prompt">Sign in to ask a question</div>
        )}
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

              {user ? (
                showReplyFor === item.qaId ? (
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
                )
              ) : (
                <div className="qa-signin-prompt" style={{ marginTop: 8 }}>Sign in to reply</div>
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
