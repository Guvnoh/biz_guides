import { useState } from 'react'
import { qaItems as initialQaItems, QaItem } from '../data/guides'
import { Icons } from '../components/Icons'

export function QAPage() {
  const [items, setItems] = useState<QaItem[]>(initialQaItems)
  const [showDialog, setShowDialog] = useState(false)
  const [newQuestion, setNewQuestion] = useState('')
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({})
  const [showReplyFor, setShowReplyFor] = useState<string | null>(null)

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim()) return
    const newItem: QaItem = {
      id: `q${Date.now()}`,
      userName: 'You',
      question: newQuestion.trim(),
      replies: [],
    }
    setItems([newItem, ...items])
    setNewQuestion('')
    setShowDialog(false)
  }

  const handleSubmitReply = (itemId: string) => {
    const text = replyTexts[itemId]
    if (!text?.trim()) return
    setItems(items.map((item) =>
      item.id === itemId
        ? { ...item, replies: [...item.replies, `You: ${text.trim()}`] }
        : item
    ))
    setReplyTexts({ ...replyTexts, [itemId]: '' })
    setShowReplyFor(null)
  }

  return (
    <div className="page-container">
      <div className="qa-page-header">
        <div>
          <h1>Ask Sellers Anything</h1>
          <p>Get answers from real business owners and our community.</p>
        </div>
        <button className="btn-ask" onClick={() => setShowDialog(true)}>
          <Icons.Add style={{ width: 18, height: 18 }} />
          Ask Question
        </button>
      </div>

      <div className="qa-list">
        {items.map((item) => (
          <div key={item.id} className="qa-card">
            <div className="qa-user">
              <div className="avatar">
                <Icons.Person />
              </div>
              <span className="user-name">{item.userName}</span>
            </div>
            <div className="qa-question">{item.question}</div>

            {item.replies.map((reply, i) => (
              <div key={i} className="qa-reply">{reply}</div>
            ))}

            {showReplyFor === item.id ? (
              <div className="reply-input-area">
                <textarea
                  placeholder="Write a reply..."
                  value={replyTexts[item.id] || ''}
                  onChange={(e) => setReplyTexts({ ...replyTexts, [item.id]: e.target.value })}
                />
                <div className="reply-actions">
                  <button className="btn-cancel" onClick={() => { setShowReplyFor(null); setReplyTexts({ ...replyTexts, [item.id]: '' }) }}>
                    Cancel
                  </button>
                  <button
                    className="btn-submit"
                    style={{ width: 'auto', padding: '0 20px', height: 36, marginTop: 0 }}
                    disabled={!replyTexts[item.id]?.trim()}
                    onClick={() => handleSubmitReply(item.id)}
                  >
                    Reply
                  </button>
                </div>
              </div>
            ) : (
              <button className="btn-reply" onClick={() => setShowReplyFor(item.id)}>
                <Icons.Reply style={{ width: 16, height: 16 }} />
                Reply
              </button>
            )}
          </div>
        ))}
      </div>

      {showDialog && (
        <div className="dialog-overlay" onClick={() => setShowDialog(false)}>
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
                disabled={!newQuestion.trim()}
                onClick={handleSubmitQuestion}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
