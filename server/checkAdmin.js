import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

try {
  await mongoose.connect(process.env.MONGODB_URI)
  const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  const password = String(process.env.ADMIN_PASSWORD || '')
  const user = await User.findOne({ email }).select('+password')

  console.log('User found:', Boolean(user))
  console.log('Role:', user?.role || 'Not found')
  console.log('Password configured:', Boolean(password))
  console.log('Password matches:', user ? await bcrypt.compare(password, user.password) : false)
} catch (error) {
  console.error('Error:', error.message)
} finally {
  await mongoose.disconnect()
}
