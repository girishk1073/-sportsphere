const mongoose = require('mongoose');

const facilitySchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  description: { type: String },
  location:    { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Facility', facilitySchema);