import express from 'express';
import Activity from './models/Activity.js';
import Leaderboard from './models/Leaderboard.js';
import Team from './models/Team.js';
import User from './models/User.js';
import Workout from './models/Workout.js';
const router = express.Router();
router.get('/api/activities/', async (_req, res) => {
    const activities = await Activity.find().sort({ createdAt: -1 }).limit(10);
    res.json(activities);
});
router.get('/api/users/', async (_req, res) => {
    const users = await User.find().sort({ name: 1 });
    res.json(users);
});
router.get('/api/teams/', async (_req, res) => {
    const teams = await Team.find().populate('members').sort({ name: 1 });
    res.json(teams);
});
router.get('/api/workouts/', async (_req, res) => {
    const workouts = await Workout.find().sort({ name: 1 });
    res.json(workouts);
});
router.get('/api/leaderboard/', async (_req, res) => {
    const leaderboard = await Leaderboard.find().sort({ score: -1, points: -1 });
    res.json(leaderboard);
});
export default router;
