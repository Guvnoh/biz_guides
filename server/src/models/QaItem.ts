import mongoose, { Schema, Document } from 'mongoose'

export interface IQaItem extends Document {
  qaId: string
  userName: string
  question: string
  replies: string[]
}

const QaItemSchema = new Schema<IQaItem>({
  qaId: { type: String, required: true, unique: true },
  userName: { type: String, required: true },
  question: { type: String, required: true },
  replies: { type: [String], default: [] },
})

export const QaItem = mongoose.model<IQaItem>('QaItem', QaItemSchema)
