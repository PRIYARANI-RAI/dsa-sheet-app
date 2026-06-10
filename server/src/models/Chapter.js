const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  youtubeLink: { type: String, default: '' },
  leetcodeLink: { type: String, default: '' },
  codeforcesLink: { type: String, default: '' },
  articleLink: { type: String, default: '' },
  level: { type: String, enum: ['Easy', 'Medium', 'Tough'], default: 'Easy' },
  order: { type: Number, default: 0 },
});

const chapterSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    order: { type: Number, default: 0 },
    problems: [problemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Chapter', chapterSchema);
