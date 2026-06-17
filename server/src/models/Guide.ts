import mongoose, { Schema, Document } from 'mongoose'

export interface ContentBlock {
  type: 'text' | 'image' | 'video' | 'heading'
  value: string
}

export interface IGuide extends Document {
  id: string
  name: string
  imageUrl: string
  minCapital: string
  freeContent: ContentBlock[]
  fullContent: ContentBlock[]
  color: string
  videoUrl: string
  ratings: number[]
  price: number
}

const ContentBlockSchema = new Schema<ContentBlock>({
  type: { type: String, enum: ['text', 'image', 'video', 'heading'], required: true },
  value: { type: String, required: true },
}, { _id: false })

const GuideSchema = new Schema<IGuide>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  minCapital: { type: String, required: true },
  freeContent: [ContentBlockSchema],
  fullContent: [ContentBlockSchema],
  color: { type: String, required: true },
  videoUrl: { type: String, default: '' },
  ratings: { type: [Number], default: [] },
  price: { type: Number, required: true },
})

export const Guide = mongoose.model<IGuide>('Guide', GuideSchema)
