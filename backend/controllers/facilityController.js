const Facility = require('../models/Facility');
const getFacilities = async (req, res) => {
  try { res.json(await Facility.find()); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
const createFacility = async (req, res) => {
  try { res.status(201).json(await Facility.create(req.body)); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
module.exports = { getFacilities, createFacility };
