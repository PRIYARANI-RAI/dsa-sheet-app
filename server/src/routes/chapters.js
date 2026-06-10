const express = require('express');
const Chapter = require('../models/Chapter');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (_req, res) => {
  try {
    const chapters = await Chapter.find().sort({ order: 1 }).lean();
    res.json(chapters);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch chapters', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id).lean();
    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }
    res.json(chapter);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch chapter', error: error.message });
  }
});

module.exports = router;
