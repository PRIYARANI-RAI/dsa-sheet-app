const express = require('express');
const Progress = require('../models/Progress');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user._id }).lean();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
});

router.put('/:chapterId/:problemId', auth, async (req, res) => {
  try {
    const { chapterId, problemId } = req.params;
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'completed must be a boolean' });
    }

    const progress = await Progress.findOneAndUpdate(
      { userId: req.user._id, chapterId, problemId },
      { completed },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update progress', error: error.message });
  }
});

router.get('/stats', auth, async (req, res) => {
  try {
    const completed = await Progress.countDocuments({ userId: req.user._id, completed: true });
    res.json({ completed });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stats', error: error.message });
  }
});

module.exports = router;
