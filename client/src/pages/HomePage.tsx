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
            <div className="hero-stat"><span>100+</span> Business Guides</div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><span> Affordable pricing</span> As low as {'₦'}{(minGuidePrice / 100).toLocaleString()}</div>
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
