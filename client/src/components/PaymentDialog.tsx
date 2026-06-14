import { useState } from 'react'
import { Icons } from './Icons'
import { api } from '../api'

interface PaymentDialogProps {
  guideName: string
  guideId: string
  onClose: () => void
  onSuccess: () => void
}

export function PaymentDialog({ guideName, guideId, onClose, onSuccess }: PaymentDialogProps) {
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [email, setEmail] = useState('')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePay = async () => {
    setError(null)
    const emailPattern = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    if (!email.trim() || !emailPattern.test(email.trim())) {
      setError('Please enter a valid email address')
      return
    }
    const expiryParts = expiry.split('/')
    if (expiryParts.length !== 2 || cardNumber.replace(/\s/g, '').length < 16 || cvv.length < 3) {
      setError('Please check your card details')
      return
    }
    const expMonth = parseInt(expiryParts[0])
    const expYear = parseInt(expiryParts[1])
    if (isNaN(expMonth) || isNaN(expYear) || expMonth < 1 || expMonth > 12) {
      setError('Invalid expiry date')
      return
    }

    setProcessing(true)
    const reference = `BG_${Math.random().toString(36).substring(2, 10).toUpperCase()}`

    try {
      await api.unlockGuide(guideId, { email: email.trim(), reference })
      setProcessing(false)
      onSuccess()
    } catch {
      setProcessing(false)
      setError('Payment failed. Please try again.')
    }
  }

  return (
    <div className="dialog-overlay" onClick={() => !processing && onClose()}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>Paystack</h3>
        <div className="dialog-sub">Unlock &quot;{guideName}&quot; Full Guide</div>
        <div className="dialog-price">₦1,000</div>

        {error && <div className="dialog-error">{error}</div>}

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value.slice(0, 50))}
            disabled={processing}
          />
        </div>
        <div className="form-group">
          <label>Card Number</label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value.slice(0, 19))}
            disabled={processing}
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>MM/YY</label>
            <input
              type="text"
              placeholder="12/26"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
              disabled={processing}
            />
          </div>
          <div className="form-group">
            <label>CVV</label>
            <input
              type="text"
              placeholder="123"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.slice(0, 4))}
              disabled={processing}
            />
          </div>
        </div>

        <button
          className="btn-pay"
          onClick={handlePay}
          disabled={processing}
        >
          {processing ? (
            <span className="btn-processing">
              <span className="spinner" />
              Processing...
            </span>
          ) : (
            <>
              <Icons.Payment />
              Pay ₦1,000
            </>
          )}
        </button>

        {!processing && (
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}
