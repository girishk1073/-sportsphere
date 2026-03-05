const Task = require('../models/Task');
const getTasksByFacility = async (req, res) => {
  try { res.json(await Task.find({ facility: req.params.facilityId }).populate('facility', 'name')); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
const createTask = async (req, res) => {
  try { res.status(201).json(await Task.create(req.body)); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
module.exports = { getTasksByFacility, createTask };
