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
    if (block.type === 'heading') {
      return <h3 key={i} className="content-heading">{block.value}</h3>
    }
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
    localStorage.setItem('lastViewedGuide', guideId)
    const stored = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
    const fetchGuide = isAdmin ? api.getGuideAdmin(guideId) : api.getGuide(guideId)
    fetchGuide
      .then((g) => {
        setGuide(g)
        const fromUser = user?.unlockedGuides || []
        const allUnlocked = [...new Set([...stored, ...fromUser])]
        if (allUnlocked.length > stored.length) {
          localStorage.setItem('unlockedGuides', JSON.stringify(allUnlocked))
        }
        setUnlocked(g.isUnlocked || isAdmin || allUnlocked.includes(guideId))
      })
      .catch(() => setGuide(null))
      .finally(() => setLoading(false))
  }, [guideId, isAdmin, user?.unlockedGuides])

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
              {user ? (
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
              ) : (
                <div className="interaction-signin">
                  <p>Sign in to ask questions and rate this guide</p>
                  <button className="btn-auth" onClick={() => navigate('/login')}>Sign In</button>
                </div>
              )}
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
