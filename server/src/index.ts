import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import guidesRouter from './routes/guides'
import qaRouter from './routes/qa'
import authRouter from './routes/auth'

const app = express()
const PORT = process.env.PORT || 3001
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bizguides'

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/guides', guidesRouter)
app.use('/api/qa', qaRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

async function start() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

start()
