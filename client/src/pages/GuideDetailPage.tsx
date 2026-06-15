import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { BusinessGuide, ContentBlock } from '../data/guides'
import { api } from '../api'
import { useAuth } from '../components/AuthContext'
import { VideoPlayer } from '../components/VideoPlayer'
import { PaymentDialog } from '../components/PaymentDialog'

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
        />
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
    api.getGuide(guideId)
      .then(setGuide)
      .catch(() => setGuide(null))
      .finally(() => setLoading(false))
  }, [guideId])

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
          <span className="back-arrow">{'\u2190'}</span>
          Back
        </button>
        <h1 style={{ marginTop: 16 }}>Guide not found</h1>
      </div>
    )
  }

  return (
    <>
      <div className="detail-hero" style={{ '--guide-image': `url(${guide.imageUrl})` } as React.CSSProperties}>
        <div className="detail-hero-overlay" />
        <div className="detail-hero-content page-container">
          <button className="back-link-white" onClick={() => navigate(-1)}>
            ← Back to guides
          </button>
          <h1>{guide.name}</h1>
          <div className="detail-meta-row">
            <span className="detail-meta-pill">Start from {guide.minCapital}</span>
            <span className="detail-meta-pill">{guide.freeContent.length + guide.fullContent.length} sections</span>
          </div>
        </div>
      </div>

      <div className="page-container">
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

              {unlocked && guide.fullContent.length > 0 && (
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
                    <span className="section-icon">{'\u{1F4AC}'}</span>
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
                    <span className="section-icon">{'\u2B50'}</span>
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

          <div className="content-sidebar">
            <div className="sidebar-card">
              <img
                className="sidebar-image"
                src={guide.imageUrl}
                alt={guide.name}
                loading="lazy"
              />
              <div className="sidebar-card-body">
                <h3>{unlocked ? 'Full Guide: Unlocked' : 'Unlock Full Guide'}</h3>
                {unlocked ? (
                  <div className="unlocked-content">
                    <h4>
                      <span className="section-icon">{'\u2705'}</span>
                      {isAdmin ? 'Admin \u2014 full access' : 'You have full access'}
                    </h4>
                    <p>The complete guide with {guide.fullContent.length} sections has been unlocked.</p>
                  </div>
                ) : (
                  <>
                    <p>
                      Get the complete guide with detailed information, insider tips, and resources to launch your {guide.name.toLowerCase()} business the right way.
                    </p>
                    <div className="price">
                      \u20A61,000 <span className="price-sub">one-time payment</span>
                    </div>
                    {user ? (
                      <button className="btn-unlock" onClick={() => setShowPayment(true)}>
                        <span className="btn-icon-img">{'\u{1F4B3}'}</span>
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
        </div>

        {showPayment && (
          <PaymentDialog
            guideName={guide.name}
            guideId={guide.id}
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
