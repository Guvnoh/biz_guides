import { Router, Request, Response } from 'express'
import https from 'https'
import jwt from 'jsonwebtoken'
import { Guide } from '../models/Guide'
import { User } from '../models/User'
import { requireAuth, requireAdmin, AuthPayload } from '../middleware'

const router = Router()

function verifyPaystackTransaction(reference: string): Promise<{ status: boolean; amount: number }> {
  return new Promise((resolve, reject) => {
    const secretKey = process.env.PAYSTACK_SECRET_KEY
    if (!secretKey) {
      reject(new Error('PAYSTACK_SECRET_KEY not configured'))
      return
    }
    const options = {
      hostname: 'api.paystack.co',
      path: `/transaction/verify/${encodeURIComponent(reference)}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
    }
    const req = https.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        try {
          const json = JSON.parse(data)
          resolve({ status: json.status, amount: json.data?.amount || 0 })
        } catch {
          reject(new Error('Invalid Paystack response'))
        }
      })
    })
    req.on('error', reject)
    req.end()
  })
}

router.get('/', async (_req: Request, res: Response) => {
  try {
    const guides = await Guide.find().select('-fullContent')
    res.json(guides)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guides' })
  }
})

router.get('/admin/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    const result = guide.toObject()
    ;(result as any).isUnlocked = true
    ;(result as any).hasFullContent = (result as any).fullContent?.length > 0
    res.json(result)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guide' })
  }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }

    const JWT_SECRET = process.env.JWT_SECRET || 'bizguides-jwt-secret-dev'
    let isUnlocked = false
    let isAdmin = false
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const token = authHeader.slice(7)
        const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload
        const user = await User.findById(decoded.userId)
        if (user) {
          if (user.unlockedGuides.includes(guide.id)) {
            isUnlocked = true
          }
          if (user.role === 'admin') {
            isAdmin = true
          }
        }
      } catch {
        // token invalid — treat as unauthenticated
      }
    }

    const result = guide.toObject()
    ;(result as any).isUnlocked = isUnlocked || isAdmin
    ;(result as any).hasFullContent = (result as any).fullContent?.length > 0
    if (!isUnlocked && !isAdmin) {
      delete (result as any).fullContent
    }
    res.json(result)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guide' })
  }
})

router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { id, name, minCapital, freeContent, fullContent, color, videoUrl, imageUrl, price } = req.body
    if (!id?.trim() || !name?.trim()) {
      res.status(400).json({ error: 'id and name are required' })
      return
    }
    const existing = await Guide.findOne({ id: id.trim() })
    if (existing) {
      res.status(409).json({ error: 'A guide with this ID already exists' })
      return
    }
    const guide = new Guide({ id: id.trim(), name, minCapital, freeContent, fullContent, color, videoUrl, imageUrl, price })
    await guide.save()
    res.status(201).json(guide)
  } catch {
    res.status(500).json({ error: 'Failed to create guide' })
  }
})

router.put('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    const allowed = ['name', 'minCapital', 'freeContent', 'fullContent', 'color', 'videoUrl', 'imageUrl', 'price']
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        (guide as any)[key] = req.body[key]
      }
    }
    await guide.save()
    res.json(guide)
  } catch {
    res.status(500).json({ error: 'Failed to update guide' })
  }
})

router.delete('/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    await Guide.deleteOne({ id: req.params.id })
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to delete guide' })
  }
})

router.post('/:id/unlock', requireAuth, async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }

    const { reference } = req.body
    if (!reference) {
      res.status(400).json({ error: 'Payment reference is required' })
      return
    }

    const verification = await verifyPaystackTransaction(reference)
    if (!verification.status) {
      res.status(400).json({ error: 'Payment verification failed' })
      return
    }

    const expectedAmount = guide.price
    if (verification.amount !== expectedAmount) {
      res.status(400).json({ error: 'Invalid payment amount' })
      return
    }

    const user = await User.findById(req.user!.userId)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }

    if (!user.unlockedGuides.includes(guide.id)) {
      user.unlockedGuides.push(guide.id)
      await user.save()
    }

    res.json({ success: true, unlockedGuides: user.unlockedGuides })
  } catch (err: any) {
    if (err.message === 'PAYSTACK_SECRET_KEY not configured') {
      res.status(500).json({ error: 'Payment system not configured. Please contact support.' })
      return
    }
    res.status(500).json({ error: 'Failed to unlock guide' })
  }
})

router.post('/:id/rate', async (req: Request, res: Response) => {
  try {
    const { rating } = req.body
    if (!rating || rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5' })
      return
    }
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    guide.ratings.push(rating)
    await guide.save()
    res.json({ success: true })
  } catch {
    res.status(500).json({ error: 'Failed to submit rating' })
  }
})

export default router
