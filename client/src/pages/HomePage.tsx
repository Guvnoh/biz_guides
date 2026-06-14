import { useNavigate } from 'react-router-dom'
import { guides, getGuideById } from '../data/guides'
import { Icons } from '../components/Icons'
import { useAuth } from '../components/AuthContext'

export function HomePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const lastViewedId = localStorage.getItem('lastViewedGuide')
  const lastGuide = lastViewedId ? getGuideById(lastViewedId) : null

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Start Small.<br />Win Big.</h1>
          <p>Step-by-step business guides for Nigerian entrepreneurs. From finding suppliers to making your first profit — we show you the way.</p>
          <button className="hero-cta" onClick={() => navigate('/guides')}>
            <Icons.MenuBook style={{ width: 20, height: 20 }} />
            Explore Guides
          </button>
        </div>
      </section>

      <div className="page-container">
        {lastGuide && (
          <div style={{ marginTop: -24, position: 'relative', zIndex: 2 }}>
            <div className="pick-card" onClick={() => navigate(`/guide/${lastGuide.id}`)}>
              <img
                className="pick-image"
                src={lastGuide.imageUrl}
                alt={lastGuide.name}
                loading="lazy"
              />
              <div style={{ flex: 1 }}>
                <div className="pick-label">Continue Where You Left Off</div>
                <div className="pick-name">{lastGuide.name}</div>
                <div className="pick-capital">You can start with {lastGuide.minCapital}</div>
              </div>
              <Icons.ArrowForward className="pick-arrow" style={{ width: 20, height: 20 }} />
            </div>
          </div>
        )}

        <section className="section">
          <div className="section-header">
            <h2>Popular Business Guides</h2>
            <p>Curated step-by-step guides to help you start and grow your business with confidence.</p>
          </div>

          <div className="guide-grid">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className="guide-card"
                onClick={() => navigate(`/guide/${guide.id}`)}
              >
                <img
                  className="card-image"
                  src={guide.imageUrl}
                  alt={guide.name}
                  loading="lazy"
                />
                <h3>{guide.name}</h3>
                <div className="card-capital">From {guide.minCapital}</div>
                <div className="card-desc">
                  {guide.steps.length} actionable steps to launch your {guide.name.toLowerCase()} business.
                </div>
                <div className="card-meta">
                  <span>
                    <Icons.MenuBook style={{ width: 14, height: 14 }} />
                    {guide.steps.length} steps
                  </span>
                  {user?.role !== 'admin' && (
                    <span>
                      <Icons.Star style={{ width: 14, height: 14 }} />
                      Unlock full guide
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
