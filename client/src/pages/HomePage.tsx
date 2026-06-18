import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { api } from '../api'

export function HomePage() {
  const navigate = useNavigate()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getGuides().then(setGuides).catch(console.error).finally(() => setLoading(false))
  }, [])

  const lastViewedId = localStorage.getItem('lastViewedGuide')
  const pickGuide = !loading && lastViewedId ? guides.find(g => g.id === lastViewedId) : null

  return (
    <>
      {/*<section className="hero">*/}
      {/*  <div className="hero-content">*/}
      {/*    <h1>Step-by-step guides to <span className="hero-accent">Start your business</span></h1>*/}
      {/*    <p>From finding suppliers to making your first sale — we show you the exact way.</p>*/}
      {/*    <div className="hero-actions">*/}
      {/*      <button className="hero-cta-primary" onClick={() => navigate('/guides')}>*/}
      {/*        Explore Guides*/}
      {/*      </button>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      <div className="page-container">
        {pickGuide && (
          <div className="pick-card" onClick={() => navigate(`/guide/${pickGuide.id}`)}>
            <img
              className="pick-image"
              src={pickGuide.imageUrl}
              alt={pickGuide.name}
              loading="lazy"
            />
            <div className="pick-body">
              <div className="pick-label">Your Pick</div>
              <div className="pick-name">{pickGuide.name}</div>
            </div>
            <span className="pick-arrow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </div>
        )}

        <section className="section">
          <div className="section-header">
            <h2>Business Guides</h2>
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
                    />
                    <div className="card-image-overlay" />
                  </div>
                  <div className="card-body">
                    <h3>{guide.name}</h3>
                    {/*<div className="card-desc">*/}
                    {/*  Step-by-step guide to launch your {guide.name.toLowerCase()} business.*/}
                    {/*</div>*/}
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
