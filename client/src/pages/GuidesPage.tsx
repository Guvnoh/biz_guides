import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BusinessGuide } from '../data/guides'
import { api } from '../api'
import { onImageError } from '../utils/images'

export function GuidesPage() {
  const navigate = useNavigate()
  const [guides, setGuides] = useState<BusinessGuide[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.getGuides().then(setGuides).catch(console.error).finally(() => setLoading(false))
  }, [])

  const filtered = guides.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="guides-list-hero">
        <div className="guides-list-hero-bg" />
        <div className="guides-list-hero-content">
          <span className="section-eyebrow">All Guides</span>
          <h1>Business Guides</h1>
          <p>Choose a business and follow our step-by-step playbook to get started.</p>
        </div>
      </div>

      <div className="page-container">
        <section className="section" style={{ paddingTop: 24 }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <div className="loading-text">Loading guides...</div>
          ) : (
            <div className="guide-grid">
              {filtered.map((guide) => (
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
                    <span className="card-arrow">{'➡️'}</span>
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
