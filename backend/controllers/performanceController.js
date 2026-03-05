const PerformanceEntry = require('../models/PerformanceEntry');
const Task = require('../models/Task');

const submitScore = async (req, res) => {
  try {
    const { taskId, score } = req.body;
    const entry = await PerformanceEntry.create({ user: req.user._id, task: taskId, score: Number(score) });
    res.status(201).json(entry);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const getLeaderboard = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const sortOrder = task.metricType === 'MAX' ? -1 : 1;
    const leaderboard = await PerformanceEntry.aggregate([
      { $match: { task: task._id } },
      { $sort: { score: sortOrder } },
      { $group: { _id: '$user', bestScore: { $first: '$score' }, date: { $first: '$createdAt' } } },
      { $sort: { bestScore: sortOrder } },
      { $group: { _id: null, entries: { $push: '$$ROOT' } } },
      { $unwind: { path: '$entries', includeArrayIndex: 'entries.rank' } },
      { $replaceRoot: { newRoot: '$entries' } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'userInfo' } },
      { $unwind: '$userInfo' },
      { $project: { rank: { $add: ['$rank', 1] }, name: '$userInfo.name', bestScore: 1, date: 1 } }
    ]);
    res.json({ task, leaderboard });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const getPersonalBests = async (req, res) => {
  try {
    const bests = await PerformanceEntry.aggregate([
      { $match: { user: req.user._id } },
      { $sort: { score: -1 } },
      { $group: { _id: '$task', bestScore: { $first: '$score' }, date: { $first: '$createdAt' } } },
      { $lookup: { from: 'tasks', localField: '_id', foreignField: '_id', as: 'taskInfo' } },
      { $unwind: '$taskInfo' },
      { $lookup: { from: 'facilities', localField: 'taskInfo.facility', foreignField: '_id', as: 'facilityInfo' } },
      { $unwind: '$facilityInfo' },
      { $project: { taskName: '$taskInfo.name', facilityName: '$facilityInfo.name', metricType: '$taskInfo.metricType', unit: '$taskInfo.unit', bestScore: 1, date: 1 } }
    ]);
    res.json(bests);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { submitScore, getLeaderboard, getPersonalBests };
