import mongoose, { Schema, Document } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  email?: string
  phone: string
  password: string
  name: string
  role: 'user' | 'admin'
  selectedBusinesses: string[]
  hasSeenOnboarding: boolean
  freeGuideAwarded: boolean
  awardedGuide: string
  unlockedGuides: string[]
  otp?: string
  otpExpires?: Date
  comparePassword(candidate: string): Promise<boolean>
}

const UserSchema = new Schema<IUser>({
  email: { type: String, unique: true, sparse: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  selectedBusinesses: { type: [String], default: [] },
  hasSeenOnboarding: { type: Boolean, default: false },
  freeGuideAwarded: { type: Boolean, default: false },
  awardedGuide: { type: String, default: '' },
  unlockedGuides: { type: [String], default: [] },
  otp: { type: String },
  otpExpires: { type: Date },
}, { timestamps: true })

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

UserSchema.methods.comparePassword = async function (candidate: string) {
  return bcrypt.compare(candidate, this.password)
}

export const User = mongoose.model<IUser>('User', UserSchema)
