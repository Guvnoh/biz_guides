import { Router, Request, Response } from 'express'
import { QaItem } from '../models/QaItem'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const items = await QaItem.find().sort({ _id: -1 })
    res.json(items)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch QA items' })
  }
})

router.post('/', async (req: Request, res: Response) => {
  try {
    const { question, userName } = req.body
    if (!question?.trim() || !userName?.trim()) {
      res.status(400).json({ error: 'Question and userName are required' })
      return
    }
    const item = new QaItem({
      qaId: `q${Date.now()}`,
      userName: userName.trim(),
      question: question.trim(),
      replies: [],
    })
    await item.save()
    res.status(201).json(item)
  } catch (err) {
    res.status(500).json({ error: 'Failed to create question' })
  }
})

router.post('/:id/reply', async (req: Request, res: Response) => {
  try {
    const { reply, userName } = req.body
    if (!reply?.trim() || !userName?.trim()) {
      res.status(400).json({ error: 'Reply and userName are required' })
      return
    }
    const item = await QaItem.findOne({ qaId: req.params.id })
    if (!item) {
      res.status(404).json({ error: 'Question not found' })
      return
    }
    item.replies.push(`${userName.trim()}: ${reply.trim()}`)
    await item.save()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit reply' })
  }
})

export default router
