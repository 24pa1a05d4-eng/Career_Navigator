
const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  inputData: { type: Object, required: true },
  aiResponse: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);
