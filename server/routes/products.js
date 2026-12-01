
import { Router } from 'express'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

const makeSlug = (value) =>
  value.toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function validateProduct(data, partial = false) {
  const required = [
    'name', 'description', 'category',
    'sku', 'weight', 'price', 'mrp'
  ]

  if (!partial) {
    for (const field of required) {
      if (data[field] === undefined || String(data[field]).trim() === '') {
        return `${field} is required.`
      }
    }
  }

  if (data.price !== undefined &&
      (!Number.isFinite(Number(data.price)) || Number(data.price) < 0)) {
    return 'Invalid selling price.'
  }

  if (data.mrp !== undefined &&
      (!Number.isFinite(Number(data.mrp)) || Number(data.mrp) < 0)) {
    return 'Invalid MRP.'
  }

  if (data.price !== undefined && data.mrp !== undefined &&
      Number(data.mrp) < Number(data.price)) {
    return 'MRP must be greater than or equal to selling price.'
  }

  if (data.stock !== undefined &&
      (!Number.isInteger(Number(data.stock)) || Number(data.stock) < 0)) {
    return 'Stock must be a non-negative whole number.'
  }

  if (data.images !== undefined &&
      (!Array.isArray(data.images) ||
       data.images.some(url => typeof url !== 'string' || url.length > 2048))) {
    return 'Images must be an array of URL strings.'
  }

  if (data.status !== undefined &&
      !['active', 'inactive'].includes(data.status)) {
    return 'Invalid product status.'
  }

  return null
}

// Public: Active products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ status: 'active' })
      .sort({ createdAt: -1 })

    res.json({ products })
  } catch {
    res.status(500).json({ message: 'Unable to fetch products.' })
  }
})

// Admin: All products
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json({ products })
  } catch {
    res.status(500).json({ message: 'Unable to fetch products.' })
  }
})

// Admin: Create product
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const error = validateProduct(req.body)
    if (error) return res.status(400).json({ message: error })

    const slug = makeSlug(req.body.name)
    const sku = String(req.body.sku).trim().toUpperCase()

    const existing = await Product.findOne({
      $or: [{ slug }, { sku }]
    })

    if (existing) {
      return res.status(409).json({
        message: 'Product name or SKU already exists.'
      })
    }

    const product = await Product.create({
      name: req.body.name,
      slug,
      description: req.body.description,
      category: req.body.category,
      sku,
      weight: req.body.weight,
      price: Number(req.body.price),
      mrp: Number(req.body.mrp),
      stock: Number(req.body.stock ?? 0),
      images: req.body.images ?? [],
      status: req.body.status ?? 'active'
    })

    res.status(201).json({
      message: 'Product created successfully.',
      product
    })
  } catch (error) {
    console.error('CREATE PRODUCT ERROR:', error)

    if (error.code === 11000) {
      return res.status(409).json({ message: 'Duplicate product name or SKU.' })
    }

    res.status(500).json({ message: error.message || 'Unable to create product.' })
  }
})

// Admin: Update product
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID.' })
    }

    const allowed = [
      'name', 'description', 'category', 'sku',
      'weight', 'price', 'mrp', 'stock', 'images', 'status'
    ]

    const updates = {}
    for (const field of allowed) {
      if (req.body[field] !== undefined) updates[field] = req.body[field]
    }

    if (!Object.keys(updates).length) {
      return res.status(400).json({ message: 'No valid fields provided.' })
    }

    const error = validateProduct(updates, true)
    if (error) return res.status(400).json({ message: error })

    const current = await Product.findById(req.params.id)
    if (!current) return res.status(404).json({ message: 'Product not found.' })

    const price = Number(updates.price ?? current.price)
    const mrp = Number(updates.mrp ?? current.mrp)

    if (mrp < price) {
      return res.status(400).json({ message: 'MRP must be at least the selling price.' })
    }

    if (updates.name) updates.slug = makeSlug(updates.name)
    if (updates.sku) updates.sku = String(updates.sku).trim().toUpperCase()

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    res.json({ message: 'Product updated successfully.', product })
  } catch (error) {
    console.error('UPDATE PRODUCT ERROR:', error)

    if (error.code === 11000) {
      return res.status(409).json({ message: 'Duplicate product name or SKU.' })
    }

    res.status(500).json({ message: error.message || 'Unable to update product.' })
  }
})

// Admin: Delete product
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID.' })
    }

    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) return res.status(404).json({ message: 'Product not found.' })

    res.json({ message: 'Product deleted successfully.' })
  } catch {
    res.status(500).json({ message: 'Unable to delete product.' })
  }
})

export default router
