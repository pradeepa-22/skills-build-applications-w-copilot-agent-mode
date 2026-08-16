import mongoose from 'mongoose';
import Activity from '../models/Activity.js';
import Leaderboard from '../models/Leaderboard.js';
import Team from '../models/Team.js';
import User from '../models/User.js';
import Workout from '../models/Workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await User.deleteMany({});
        await Team.deleteMany({});
        await Activity.deleteMany({});
        await Workout.deleteMany({});
        await Leaderboard.deleteMany({});
        const users = await User.insertMany([
            { name: 'Ava Patel', email: 'ava@example.com', username: 'ava', role: 'Captain', team: 'Rockets' },
            { name: 'Liam Chen', email: 'liam@example.com', username: 'liam', role: 'Student', team: 'Rockets' },
            { name: 'Maya Johnson', email: 'maya@example.com', username: 'maya', role: 'Captain', team: 'Falcons' },
            { name: 'Noah Smith', email: 'noah@example.com', username: 'noah', role: 'Student', team: 'Falcons' },
        ]);
        const rockets = await Team.create({
            name: 'Rockets',
            description: 'Explosive cardio and agility training',
            members: [users[0]._id, users[1]._id],
        });
        const falcons = await Team.create({
            name: 'Falcons',
            description: 'Balanced endurance and coordination routine',
            members: [users[2]._id, users[3]._id],
        });
        await Activity.insertMany([
            { user: 'Ava Patel', type: 'Running', date: '2026-08-10', duration: 25, notes: 'Tempo intervals' },
            { user: 'Maya Johnson', type: 'Strength', date: '2026-08-11', duration: 40, notes: 'Upper body circuit' },
            { user: 'Liam Chen', type: 'Yoga', date: '2026-08-12', duration: 20, notes: 'Mobility focus' },
        ]);
        await Workout.insertMany([
            { name: 'Power Sprint Circuit', duration: 30, focus: 'Cardio', difficulty: 'Intermediate' },
            { name: 'Core Burn Session', duration: 20, focus: 'Core', difficulty: 'Beginner' },
            { name: 'Strength Ladder', duration: 35, focus: 'Strength', difficulty: 'Intermediate' },
        ]);
        await Leaderboard.insertMany([
            { name: 'Ava Patel', team: rockets.name, score: 980, points: 980 },
            { name: 'Maya Johnson', team: falcons.name, score: 940, points: 940 },
            { name: 'Liam Chen', team: rockets.name, score: 900, points: 900 },
            { name: 'Noah Smith', team: falcons.name, score: 880, points: 880 },
        ]);
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
