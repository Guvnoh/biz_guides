import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { api } from '../api'
import { useAuth } from './AuthContext'

interface PaymentDialogProps {
  guideName: string
  guideId: string
  amount: number
  onClose: () => void
  onSuccess: () => void
}

declare global {
  interface Window {
    PaystackPop: {
      setup: (config: {
        key: string
        email: string
        amount: number
        ref: string
        onClose: () => void
        callback: (response: { reference: string; status: string }) => void
      }) => { openIframe: () => void }
    }
  }
}

export function PaymentDialog({ guideName, guideId, amount, onClose, onSuccess }: PaymentDialogProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scriptLoaded, setScriptLoaded] = useState(false)

  useEffect(() => {
    if (window.PaystackPop) {
      setScriptLoaded(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://js.paystack.co/v1/inline.js'
    script.onload = () => setScriptLoaded(true)
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handlePay = () => {
    setError(null)
    if (!window.PaystackPop) {
      setError('Payment system is loading. Please try again.')
      return
    }
    if (!user?.email) {
      setError('An email is required to process payment. Please add an email in your profile.')
      return
    }

    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
    if (!publicKey) {
      setError('Payment system not configured. Please contact support.')
      return
    }

    const reference = `BG_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`

    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: user.email,
      amount,
      ref: reference,
      onClose: () => {
        setLoading(false)
      },
      callback: async (response) => {
        setLoading(true)
        try {
          const result = await api.unlockGuide(guideId, response.reference)
          syncUnlockedGuides(result.unlockedGuides)
          onSuccess()
        } catch (err: any) {
          try {
            const msg = JSON.parse(err.message)
            setError(msg.error || 'Payment verification failed')
          } catch {
            setError('Payment verification failed. Please contact support.')
          }
        } finally {
          setLoading(false)
        }
      },
    })

    handler.openIframe()
  }

  return createPortal(
    <div className="dialog-overlay" onClick={() => !loading && onClose()}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>Unlock Full Guide</h3>
        <div className="dialog-sub">Pay securely with Paystack</div>
        <div className="dialog-price">₦{(amount / 100).toLocaleString()}</div>

        {error && <div className="dialog-error">{error}</div>}

        {!scriptLoaded ? (
          <div className="btn-pay" style={{ textAlign: 'center', padding: '16px 0', opacity: 0.6 }}>
            Loading payment...
          </div>
        ) : (
          <button
            className="btn-pay"
            onClick={handlePay}
            disabled={loading}
          >
            {loading ? (
              <span className="btn-processing">
                <span className="spinner" />
                Verifying...
              </span>
            ) : (
              <span>Pay ₦{(amount / 100).toLocaleString()}</span>
            )}
          </button>
        )}

        {!loading && (
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        )}
      </div>
    </div>,
    document.body
  )
}

function syncUnlockedGuides(unlockedGuides: string[]) {
  localStorage.setItem('unlockedGuides', JSON.stringify(unlockedGuides))
}
