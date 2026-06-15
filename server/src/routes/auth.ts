import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User'
import { Guide } from '../models/Guide'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'bizguides-jwt-secret-dev'

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

router.post('/send-otp', async (req: Request, res: Response) => {
  try {
    const { phone } = req.body
    if (!phone?.trim()) {
      res.status(400).json({ error: 'Phone number is required' })
      return
    }

    const existing = await User.findOne({ phone: phone.trim() })
    if (existing) {
      if (existing.name && existing.password) {
        res.status(409).json({ error: 'Phone number already registered. Please login.' })
        return
      }
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000)
      existing.otp = otp
      existing.otpExpires = otpExpires
      await existing.save()
      console.log(`[OTP] ${phone}: ${otp}`)
      res.json({ success: true, message: 'OTP sent to your phone' })
      return
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000)

    const user = new User({
      phone: phone.trim(),
      otp,
      otpExpires,
      name: '',
      password: '',
    })
    await user.save()

    console.log(`[OTP] ${phone}: ${otp}`)

    res.json({ success: true, message: 'OTP sent to your phone' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to send OTP' })
  }
})

router.post('/signup', async (req: Request, res: Response) => {
  try {
    const { name, phone, email, password, otp } = req.body
    if (!name?.trim() || !phone?.trim() || !password?.trim() || !otp?.trim()) {
      res.status(400).json({ error: 'Name, phone, password, and OTP are required' })
      return
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' })
      return
    }

    const user = await User.findOne({ phone: phone.trim() })
    if (!user) {
      res.status(400).json({ error: 'No OTP request found. Please request OTP first.' })
      return
    }
    if (user.otp !== otp.trim()) {
      res.status(400).json({ error: 'Invalid OTP' })
      return
    }
    if (!user.otpExpires || user.otpExpires < new Date()) {
      res.status(400).json({ error: 'OTP has expired. Please request a new one.' })
      return
    }

    if (email?.trim()) {
      const emailUser = await User.findOne({ email: email.toLowerCase().trim(), _id: { $ne: user._id } })
      if (emailUser) {
        res.status(409).json({ error: 'Email already registered' })
        return
      }
    }

    user.name = name.trim()
    user.password = password
    if (email?.trim()) user.email = email.toLowerCase().trim()
    user.otp = undefined
    user.otpExpires = undefined
    await user.save()

    const token = jwt.sign(
      { userId: user._id, email: user.email || '', phone: user.phone, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' },
    )
    res.status(201).json({
      token,
      user: {
        id: user._id,
        phone: user.phone,
        email: user.email || '',
        name: user.name,
        role: user.role,
        hasSeenOnboarding: user.hasSeenOnboarding,
        unlockedGuides: user.unlockedGuides,
      },
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to sign up' })
  }
})

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password?.trim()) {
      res.status(400).json({ error: 'Email/phone and password are required' })
      return
    }
    const user = await User.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { phone: email.trim() },
      ],
    })
    if (!user) {
      res.status(401).json({ error: 'Invalid email/phone or password' })
      return
    }
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email/phone or password' })
      return
    }
    const token = jwt.sign(
      { userId: user._id, email: user.email || '', phone: user.phone, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' },
    )
    res.json({
      token,
      user: {
        id: user._id,
        phone: user.phone,
        email: user.email || '',
        name: user.name,
        role: user.role,
        hasSeenOnboarding: user.hasSeenOnboarding,
        unlockedGuides: user.unlockedGuides,
      },
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to log in' })
  }
})

router.get('/me', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role: string; name: string }
    const user = await User.findById(decoded.userId)
    res.json({
      user: {
        id: decoded.userId,
        phone: user?.phone || '',
        email: decoded.email,
        name: decoded.name,
        role: decoded.role,
        hasSeenOnboarding: user ? user.hasSeenOnboarding : true,
        unlockedGuides: user?.unlockedGuides || [],
      },
    })
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

router.post('/onboard', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const { selectedIds } = req.body

    const user = await User.findById(decoded.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }

    const ids = Array.isArray(selectedIds) ? selectedIds : []
    user.selectedBusinesses = ids
    user.hasSeenOnboarding = true
    user.freeGuideAwarded = true

    if (ids.length > 0) {
      user.awardedGuide = pickRandom(ids)
    } else {
      const allGuides = await Guide.find().select('id name')
      if (allGuides.length > 0) {
        user.awardedGuide = pickRandom(allGuides.map(g => g.id))
      }
    }

    if (user.awardedGuide && !user.unlockedGuides.includes(user.awardedGuide)) {
      user.unlockedGuides.push(user.awardedGuide)
    }

    await user.save()

    let awardedGuideName = ''
    if (user.awardedGuide) {
      const guide = await Guide.findOne({ id: user.awardedGuide }).select('name')
      if (guide) awardedGuideName = guide.name
    }

    res.json({
      success: true,
      awardedGuide: user.awardedGuide,
      awardedGuideName,
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to complete onboarding' })
  }
})

router.post('/change-password', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    const token = authHeader.slice(7)
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const { currentPassword, newPassword } = req.body
    if (!currentPassword?.trim() || !newPassword?.trim()) {
      res.status(400).json({ error: 'Current password and new password are required' })
      return
    }
    if (newPassword.length < 6) {
      res.status(400).json({ error: 'New password must be at least 6 characters' })
      return
    }
    const user = await User.findById(decoded.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }
    const isMatch = await user.comparePassword(currentPassword)
    if (!isMatch) {
      res.status(400).json({ error: 'Current password is incorrect' })
      return
    }
    user.password = newPassword
    await user.save()
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to change password' })
  }
})

export default router
