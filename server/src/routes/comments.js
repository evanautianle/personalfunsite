import express from 'express'
import { Filter } from 'bad-words'
import Comment from '../models/Comment.js'

const router = express.Router()
const filter = new Filter()

router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find().sort({ createdAt: -1 }).limit(50)
    res.json(comments)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name, message } = req.body
    if (!name?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Name and message are required' })
    }
    if (filter.isProfane(name) || filter.isProfane(message)) {
      return res.status(400).json({ error: 'Please keep it clean!' })
    }
    const comment = await Comment.create({ name: name.trim(), message: message.trim() })
    res.status(201).json(comment)
  } catch (err) {
    res.status(500).json({ error: 'Failed to save comment' })
  }
})

export default router
