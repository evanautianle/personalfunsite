import express from 'express'
import Link from '../models/Link.js'

const router = express.Router()

// GET all links ordered by `order` field
router.get('/', async (req, res) => {
  try {
    const links = await Link.find().sort({ order: 1 })
    res.json(links)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch links' })
  }
})

export default router
