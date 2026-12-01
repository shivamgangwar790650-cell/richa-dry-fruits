import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import helmet from 'helmet'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import path from 'path'
import { fileURLToPath } from 'url'

import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import orderRoutes from './routes/orders.js'
import User from './models/User.js'
import Product from './models/Product.js'
import { products as initialProducts } from '../src/data.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.set('trust proxy', 1)
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }))
app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Richa Dry Fruits API' })
})

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

const distPath = path.join(__dirname, '..', 'dist')
app.use(express.static(distPath))

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Unexpected server error.' })
})

async function ensureAdminUser() {
  const email = (process.env.ADMIN_EMAIL || 'admin@richadryfruits.in').trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD || 'Hitesh2003richadryfruit'
  const name = process.env.ADMIN_NAME || 'Richa Store Admin'
  const hashedPassword = await bcrypt.hash(password, 12)

  await User.findOneAndUpdate(
    { email },
    {
      $set: { name, email, password: hashedPassword, role: 'admin' },
      $unset: { passwordHash: '' }
    },
    { upsert: true, new: true }
  )
  console.log(`Admin account ready: ${email}`)
}

async function ensureInitialProducts() {
  const count = await Product.countDocuments()
  if (count === 0) {
    const docs = initialProducts.map((p, idx) => ({
      name: p.name,
      slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      sku: `RDF-INIT-00${idx + 1}`,
      description: p.description,
      category: p.category,
      weight: p.weight,
      price: p.price,
      mrp: p.oldPrice || p.price,
      stock: p.stock ?? 20,
      images: p.image ? [p.image] : [],
      status: 'active'
    }))
    await Product.insertMany(docs)
    console.log(`Seeded ${docs.length} initial products into MongoDB Atlas`)
  }
}

const port = process.env.PORT || 5000

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected')
    await ensureAdminUser()
    await ensureInitialProducts()
    app.listen(port, () => console.log(`Server running on port ${port}`))
  })
  .catch(error => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })

