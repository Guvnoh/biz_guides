import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icons, getIconForGuide } from './Icons'
import { api } from '../api'
import { guides, BusinessGuide } from '../data/guides'
import { useAuth } from './AuthContext'

interface BusinessSelectDialogProps {
  onComplete: () => void
}

export function BusinessSelectDialog({ onComplete }: BusinessSelectDialogProps) {
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [step, setStep] = useState<'select' | 'awarded'>('select')
  const [awardedGuide, setAwardedGuide] = useState<BusinessGuide | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleContinue = async () => {
    setSubmitting(true)
    try {
      const res = await api.completeOnboarding([...selectedIds])
      setUser((prev) => prev ? { ...prev, hasSeenOnboarding: true } : null)
      const awarded = guides.find((g) => g.id === res.awardedGuide)
      setAwardedGuide(awarded || null)
      setStep('awarded')

      const unlocked = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
      if (!unlocked.includes(res.awardedGuide)) {
        unlocked.push(res.awardedGuide)
        localStorage.setItem('unlockedGuides', JSON.stringify(unlocked))
      }
    } catch {
      setSubmitting(false)
      onComplete()
    }
  }

  const handleSkip = async () => {
    setSubmitting(true)
    try {
      const res = await api.completeOnboarding([])
      setUser((prev) => prev ? { ...prev, hasSeenOnboarding: true } : null)
      const awarded = guides.find((g) => g.id === res.awardedGuide)
      setAwardedGuide(awarded || null)
      setStep('awarded')

      const unlocked = JSON.parse(localStorage.getItem('unlockedGuides') || '[]')
      if (!unlocked.includes(res.awardedGuide)) {
        unlocked.push(res.awardedGuide)
        localStorage.setItem('unlockedGuides', JSON.stringify(unlocked))
      }
    } catch {
      setSubmitting(false)
      onComplete()
    }
  }

  if (step === 'awarded') {
    const handleCheckItOut = () => {
      onComplete()
      if (awardedGuide) navigate(`/guide/${awardedGuide.id}`)
    }

    return (
      <div className="dialog-overlay">
        <div className="dialog dialog-awarded" onClick={(e) => e.stopPropagation()}>
          {awardedGuide ? (
            <>
              <div className="awarded-badge">Congratulations!</div>
              <div className="awarded-image">
                <img src={awardedGuide.imageUrl} alt={awardedGuide.name} />
              </div>
              <h3>You've won a free guide!</h3>
              <div className="dialog-sub">
                <strong>{awardedGuide.name}</strong> has been unlocked for you — completely free.
              </div>
              <div className="awarded-meta">
                <span>{awardedGuide.steps.length} Steps</span>
                <span>{awardedGuide.minCapital}</span>
              </div>
              <button className="btn-auth" onClick={handleCheckItOut}>
                Check it out
              </button>
              <button className="btn-skip" onClick={onComplete}>
                Maybe later
              </button>
            </>
          ) : (
            <>
              <h3>Welcome to BizGuides!</h3>
              <div className="dialog-sub">
                Enjoy your free guide and start your business journey!
              </div>
              <button className="btn-auth" onClick={onComplete}>
                Start Exploring
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="dialog-overlay">
      <div className="dialog dialog-select" onClick={(e) => e.stopPropagation()}>
        <h3>Welcome to BizGuides</h3>
        <div className="dialog-sub">
          Which businesses are you interested in? Select all that apply, and we'll award you a free guide to get started.
        </div>

        <div className="business-grid">
          {guides.map((guide) => {
            const selected = selectedIds.has(guide.id)
            const Icon = Icons[getIconForGuide(guide.icon)]
            return (
              <div
                key={guide.id}
                className={`business-option${selected ? ' selected' : ''}`}
                onClick={() => toggle(guide.id)}
              >
                <div className="business-option-check">
                  {selected && <Icons.CheckCircle />}
                </div>
                <div className="business-option-icon" style={{ background: guide.color }}>
                  <Icon />
                </div>
                <div className="business-option-name">{guide.name}</div>
                <div className="business-option-capital">{guide.minCapital}</div>
              </div>
            )
          })}
        </div>

        <div className="dialog-actions">
          <button className="btn-auth" onClick={handleContinue} disabled={submitting}>
            {submitting ? 'Awarding...' : selectedIds.size > 0 ? `Continue (${selectedIds.size})` : 'Continue'}
          </button>
          <button className="btn-skip" onClick={handleSkip} disabled={submitting}>
            Skip — surprise me
          </button>
        </div>
      </div>
    </div>
  )
}
