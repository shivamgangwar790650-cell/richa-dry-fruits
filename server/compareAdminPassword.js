import 'dotenv/config'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import User from './models/User.js'

await mongoose.connect(process.env.MONGODB_URI)

const email = process.env.ADMIN_EMAIL.toLowerCase().trim()

const user = await User.findOne({ email }).select('+password')

if (!user) {
  console.log('Admin user not found')
} else {
  const matches = await bcrypt.compare(
    process.env.ADMIN_PASSWORD,
    user.password
  )

  console.log({
    adminFound: true,
    adminRole: user.role,
    envPasswordLength: process.env.ADMIN_PASSWORD.length,
    databasePasswordMatchesEnv: matches
  })
}

await mongoose.disconnect()