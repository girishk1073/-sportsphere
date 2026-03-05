const mongoose = require('mongoose');
const performanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  score: { type: Number, required: true }
}, { timestamps: true });
module.exports = mongoose.model('PerformanceEntry', performanceSchema);
