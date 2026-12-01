
import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'

const router = Router()

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many sign-in attempts. Please try again in 15 minutes.'
  }
})

const safeUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role
})

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim()
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')

    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({
        message: 'Please enter a valid name.'
      })
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address.'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.'
      })
    }

    if (await User.exists({ email })) {
      return res.status(409).json({
        message: 'An account with this email already exists.'
      })
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      role: 'user'
    })

    return res.status(201).json({
      message: 'Account created successfully.',
      user: safeUser(user)
    })

  } catch (error) {
    console.error('REGISTER ERROR:', error.message)

    return res.status(500).json({
      message: 'Could not create account.'
    })
  }
})

// LOGIN
router.post('/login', loginLimit, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')

    const user = await User.findOne({ email }).select('+password')

    const passwordMatches = user
      ? await bcrypt.compare(password, user.password)
      : false

    // Temporary diagnostic logging (never logs the password)
    console.log('LOGIN DEBUG:', {
      emailReceived: email,
      userFound: Boolean(user),
      role: user?.role || null,
      passwordReceived: password.length > 0,
      passwordLength: password.length,
      passwordMatches
    })

    if (!user || !passwordMatches) {
      return res.status(401).json({
        message: 'Email or password is incorrect.'
      })
    }

    if (
      req.body.requestedRole === 'admin' &&
      user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'This account does not have administrator privileges.'
      })
    }

    if (
      req.body.requestedRole === 'user' &&
      user.role !== 'user'
    ) {
      return res.status(403).json({
        message: 'Please use the Admin sign-in option.'
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured.')
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d'
      }
    )

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: safeUser(user)
    })

  } catch (error) {
    console.error('LOGIN ERROR:', error.message)

    return res.status(500).json({
      message: 'Unable to sign in right now.'
    })
  }
})

// CURRENT USER
router.get('/me', protect, (req, res) => {
  return res.status(200).json({
    user: safeUser(req.user)
  })
})

export default router
