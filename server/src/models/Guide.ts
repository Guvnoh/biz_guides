import mongoose, { Schema, Document } from 'mongoose'

export interface GuideStep {
  title: string
  content: string
}

export interface IGuide extends Document {
  id: string
  name: string
  icon: string
  imageUrl: string
  minCapital: string
  steps: GuideStep[]
  lockedContent: string
  color: string
  videoUrl: string
  ratings: number[]
}

const GuideSchema = new Schema<IGuide>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  icon: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  minCapital: { type: String, required: true },
  steps: [{ title: String, content: String }],
  lockedContent: { type: String, required: true },
  color: { type: String, required: true },
  videoUrl: { type: String, default: '' },
  ratings: { type: [Number], default: [] },
})

export const Guide = mongoose.model<IGuide>('Guide', GuideSchema)
