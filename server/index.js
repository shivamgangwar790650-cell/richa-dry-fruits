import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import helmet from 'helmet'
import cors from 'cors'

import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import orderRoutes from './routes/orders.js'

const app = express()

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}))
app.use(express.json({ limit: '100kb' }))

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Richa Dry Fruits API'
  })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({
    message: 'Unexpected server error.'
  })
})

const port = process.env.PORT || 5000

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error(
    'Set JWT_SECRET to a random string of at least 32 characters in .env'
  )
}

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected')

    app.listen(port, () => {
      console.log(`API running at http://localhost:${port}`)
    })
  })
  .catch(error => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })