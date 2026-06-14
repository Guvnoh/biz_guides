import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getGuideById } from '../data/guides'
import { Icons } from '../components/Icons'
import { useAuth } from '../components/AuthContext'
import { VideoPlayer } from '../components/VideoPlayer'
import { PaymentDialog } from '../components/PaymentDialog'

export function GuideDetailPage() {
  const { guideId } = useParams<{ guideId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const guide = guideId ? getGuideById(guideId) : undefined

  const [unlocked, setUnlocked] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [qaText, setQaText] = useState('')
  const [qaSubmitted, setQaSubmitted] = useState(false)
  const [rating, setRating] = useState(0)
  const [submittedRating, setSubmittedRating] = useState(0)

  const isAdmin = user?.role === 'admin'

  useEffect(() => {
    if (guideId) {
      localStorage.setItem('lastViewedGuide', guideId)
      const unlockedGuides = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
      setUnlocked(unlockedGuides.includes(guideId) || isAdmin)
    }
  }, [guideId, isAdmin])

  if (!guide) {
    return (
      <div className="page-container" style={{ padding: '40px 24px' }}>
        <button className="back-link" onClick={() => navigate(-1)}>
          <Icons.ArrowBack style={{ width: 18, height: 18 }} />
          Back
        </button>
        <h1 style={{ marginTop: 16 }}>Guide not found</h1>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="detail-header">
        <button className="back-link" onClick={() => navigate(-1)}>
          <Icons.ArrowBack style={{ width: 18, height: 18 }} />
          Back to guides
        </button>
        <h1>{guide.name}</h1>
        <div className="detail-meta">
          <span>Start from {guide.minCapital}</span>
          <span>&middot;</span>
          <span>{guide.steps.length} steps</span>
        </div>
      </div>

      <div className="video-section">
        <VideoPlayer videoUrl={guide.videoUrl} />
      </div>

      <div className="content-grid">
        <div className="content-main">
          <div className="steps-section">
            <h2>Step-by-Step Guide</h2>
            {guide.steps.map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-number">{i + 1}</div>
                <h4>{step.title}</h4>
                <p>{step.content}</p>
              </div>
            ))}
          </div>

          <div className="interaction-section">
            <div className="interaction-grid">
              <div className="interaction-card">
                <h4>
                  <Icons.Forum style={{ width: 18, height: 18 }} />
                  Ask a Question
                </h4>
                <textarea
                  placeholder={`Ask a question about ${guide.name}...`}
                  value={qaText}
                  onChange={(e) => setQaText(e.target.value)}
                />
                <button
                  className="btn-submit"
                  disabled={!qaText.trim()}
                  onClick={() => setQaSubmitted(true)}
                >
                  {qaSubmitted ? 'Question Submitted ✓' : 'Submit Question'}
                </button>
              </div>

              <div className="interaction-card">
                <h4>
                  <Icons.Star style={{ width: 18, height: 18 }} />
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
                      {i <= rating ? '\u2605' : '\u2606'}
                    </button>
                  ))}
                </div>
                {submittedRating === 0 ? (
                  <button
                    className="btn-rate"
                    disabled={rating === 0}
                    onClick={() => setSubmittedRating(rating)}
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

        <div className="content-sidebar">
          <div className="sidebar-card">
            <img
              className="sidebar-image"
              src={guide.imageUrl}
              alt={guide.name}
              loading="lazy"
            />
            <h3>{unlocked ? 'Full Guide: Unlocked' : 'Unlock Full Guide'}</h3>
            {unlocked ? (
              <div className="unlocked-content">
                <h4>
                  <Icons.CheckCircle style={{ width: 22, height: 22 }} />
                  {isAdmin ? 'Admin — full access' : 'You have full access'}
                </h4>
                <div className="unlocked-list">{guide.lockedContent}</div>
              </div>
            ) : (
              <>
                <p>
                  Get the complete supplier list, pricing secrets, and insider tips to launch your {guide.name.toLowerCase()} business the right way.
                </p>
                <div className="price">
                  ₦1,000 <span className="price-sub">one-time payment</span>
                </div>
                <button className="btn-secondary" onClick={() => setShowPayment(true)}>
                  <Icons.Payment style={{ width: 18, height: 18 }} />
                  Pay with Paystack
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showPayment && (
        <PaymentDialog
          guideName={guide.name}
          guideId={guide.id}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            setShowPayment(false)
            setUnlocked(true)
            const unlockedGuides = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
            unlockedGuides.push(guide.id)
            localStorage.setItem('unlockedGuides', JSON.stringify(unlockedGuides))
          }}
        />
      )}
    </div>
  )
}
