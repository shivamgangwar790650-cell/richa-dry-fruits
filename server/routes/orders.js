import { Router } from 'express'
import mongoose from 'mongoose'
import crypto from 'crypto'
import Razorpay from 'razorpay'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { protect } from '../middleware/auth.js'

const router = Router()

const getRazorpay = () => new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })

// 1. Order Create + Razorpay Order ID generate karna
router.post('/create', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod = 'RAZORPAY' } = req.body

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty.' })
    }

    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.phone ||
      !shippingAddress?.addressLine ||
      !shippingAddress?.city ||
      !shippingAddress?.state ||
      !shippingAddress?.pincode
    ) {
      return res.status(400).json({ message: 'Please fill in all required shipping address fields.' })
    }

    const orderItems = []
    let subtotal = 0

    for (const item of items) {
      const dbProduct = mongoose.Types.ObjectId.isValid(item.id) ? await Product.findById(item.id) : await Product.findOne({ name: item.name })
      if (!dbProduct) {
        return res.status(404).json({ message: `Product not found: ${item.name || item.id}` })
      }
      if (dbProduct.stock < item.qty) {
        return res.status(400).json({ message: `Insufficient stock for ${dbProduct.name}` })
      }

      const lineTotal = dbProduct.price * Number(item.qty)
      subtotal += lineTotal

      orderItems.push({
        product: dbProduct._id,
        name: dbProduct.name,
        sku: dbProduct.sku,
        weight: dbProduct.weight,
        image: dbProduct.images?.[0] || '',
        price: dbProduct.price,
        quantity: Number(item.qty),
        lineTotal
      })
    }

    const shippingCharge = subtotal >= 999 ? 0 : 79
    const totalAmount = subtotal + shippingCharge
    const orderNumber = `RDF-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`

    // COD Order flow
    if (paymentMethod === 'COD') {
      const order = await Order.create({
        orderNumber,
        user: req.user._id,
        items: orderItems,
        shippingAddress: {
          ...shippingAddress,
          email: shippingAddress.email || req.user.email
        },
        subtotal,
        shippingCharge,
        totalAmount,
        paymentMethod: 'COD',
        paymentStatus: 'PENDING',
        orderStatus: 'CONFIRMED'
      })

      for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
      }

      return res.status(201).json({ success: true, order })
    }

    // Razorpay Order Create
    const rzpOrder = await getRazorpay().orders.create({
      amount: Math.round(totalAmount * 100),
      currency: 'INR',
      receipt: orderNumber
    })

    const order = await Order.create({
      orderNumber,
      user: req.user._id,
      items: orderItems,
      shippingAddress: {
        ...shippingAddress,
        email: shippingAddress.email || req.user.email
      },
      subtotal,
      shippingCharge,
      totalAmount,
      paymentMethod: 'RAZORPAY',
      paymentStatus: 'PENDING',
      orderStatus: 'PENDING',
      razorpayOrderId: rzpOrder.id
    })

    return res.status(201).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      razorpayOrder: rzpOrder,
      order
    })
  } catch (error) {
    console.error('CREATE ORDER ERROR:', error)
    return res.status(500).json({ message: error.message || 'Could not create order.' })
  }
})

// 2. Razorpay Payment Signature Verify karna
router.post('/verify', protect, async (req, res) => {
  try {
    const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

    const sign = `${razorpay_order_id}|${razorpay_payment_id}`
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest('hex')

    if (razorpay_signature !== expectedSign) {
      await Order.findByIdAndUpdate(orderId, { paymentStatus: 'FAILED' })
      return res.status(400).json({ success: false, message: 'Payment signature verification failed.' })
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus: 'PAID',
        orderStatus: 'CONFIRMED',
        razorpayPaymentId: razorpay_payment_id,
        paidAt: new Date()
      },
      { new: true }
    )

    if (order) {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
      }
    }

    return res.status(200).json({ success: true, message: 'Payment verified!', order })
  } catch (error) {
    console.error('VERIFY PAYMENT ERROR:', error)
    return res.status(500).json({ success: false, message: 'Payment verification error.' })
  }
})

// 3. Logged-in user ke apne orders
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ orders })
  } catch (error) {
    res.status(500).json({ message: 'Unable to load orders.' })
  }
})

// 4. Admin ke saare orders
router.get('/admin/all', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required.' })
    }
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 })
    res.json({ orders })
  } catch (error) {
    res.status(500).json({ message: 'Unable to load admin orders.' })
  }
})

// 5. Admin order status update
router.patch('/:id/status', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required.' })
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: req.body.orderStatus },
      { new: true }
    )
    res.json({ order })
  } catch (error) {
    res.status(500).json({ message: 'Unable to update order status.' })
  }
})

export default router


