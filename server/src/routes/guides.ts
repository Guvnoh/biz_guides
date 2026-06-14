import { Router, Request, Response } from 'express'
import { Guide } from '../models/Guide'
import { requireAdmin } from '../middleware'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const guides = await Guide.find().select('-ratings')
    res.json(guides)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guides' })
  }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    res.json(guide)
  } catch {
    res.status(500).json({ error: 'Failed to fetch guide' })
  }
})

router.post('/', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { id, name, icon, minCapital, steps, lockedContent, color, videoUrl } = req.body
    if (!id?.trim() || !name?.trim()) {
      res.status(400).json({ error: 'id and name are required' })
      return
    }
    const existing = await Guide.findOne({ id: id.trim() })
    if (existing) {
      res.status(409).json({ error: 'A guide with this ID already exists' })
      return
    }
    const guide = new Guide({ id: id.trim(), name, icon, minCapital, steps, lockedContent, color, videoUrl })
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
    const allowed = ['name', 'icon', 'minCapital', 'steps', 'lockedContent', 'color', 'videoUrl']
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

router.post('/:id/unlock', async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ id: req.params.id })
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' })
      return
    }
    res.json({ success: true })
  } catch {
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
