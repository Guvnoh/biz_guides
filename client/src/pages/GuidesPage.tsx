import { useNavigate } from 'react-router-dom'
import { guides } from '../data/guides'
import { Icons } from '../components/Icons'

export function GuidesPage() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <div className="guides-list-header">
        <h1>All Business Guides</h1>
        <p>Choose a business and follow our step-by-step playbook to get started.</p>
      </div>

      <section className="section" style={{ paddingTop: 24 }}>
        {guides.map((guide) => (
          <div
            key={guide.id}
            className="guide-list-item"
            onClick={() => navigate(`/guide/${guide.id}`)}
          >
            <img
              className="list-image"
              src={guide.imageUrl}
              alt={guide.name}
              loading="lazy"
            />
            <div className="list-info">
              <h3>{guide.name}</h3>
              <div className="list-capital">Start from {guide.minCapital}</div>
              <div className="list-steps">{guide.steps.length} steps to follow</div>
            </div>
            <Icons.ArrowForward className="list-arrow" style={{ width: 20, height: 20 }} />
          </div>
        ))}
      </section>
    </div>
  )
}
