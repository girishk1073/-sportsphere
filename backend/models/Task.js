const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  facility:   { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
  metricType: { type: String, enum: ['MAX', 'MIN'], required: true },
  unit:       { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);