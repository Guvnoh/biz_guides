import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { PasswordInput } from '../components/PasswordInput'
import { api } from '../api'

export function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'form' | 'otp'>('form')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  const handleSendOtp = async () => {
    setError('')
    if (!phone.trim() || phone.trim().length < 10) {
      setError('Please enter a valid phone number')
      return
    }
    setLoading(true)
    try {
      await api.sendOtp(phone.trim())
      setOtpSent(true)
      setStep('otp')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setError(msg.error || 'Failed to send OTP')
      } catch {
        setError('Failed to send OTP. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (otp.length < 4) {
      setError('Please enter the OTP sent to your phone')
      return
    }
    setLoading(true)
    try {
      await signup(name.trim(), phone.trim(), password, otp.trim(), email.trim() || undefined)
      navigate('/')
    } catch (err: any) {
      try {
        const msg = JSON.parse(err.message)
        setError(msg.error || 'Sign up failed')
      } catch {
        setError('Sign up failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-visual-logo">BizGuides</div>
          <p>&ldquo;The right guide can save you months of trial and error.&rdquo;</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Create account</h1>
          <div className="auth-sub">Start your business journey with BizGuides</div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 08031234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                disabled={otpSent}
              />
            </div>

            {!otpSent ? (
              <button
                type="button"
                className="btn-auth"
                onClick={handleSendOtp}
                disabled={loading}
                style={{ marginBottom: 16 }}
              >
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            ) : (
              <>
                <div className="form-group">
                  <label>Email (optional)</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <PasswordInput
                  label="Password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />

                <div className="form-group">
                  <label>OTP Code</label>
                  <div className="otp-row">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Enter 6-digit code"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      required
                    />
                    <button
                      type="button"
                      className="btn-resent-otp"
                      onClick={handleSendOtp}
                      disabled={loading}
                    >
                      Resend
                    </button>
                  </div>
                </div>

                <button className="btn-auth" type="submit" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </>
            )}
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
