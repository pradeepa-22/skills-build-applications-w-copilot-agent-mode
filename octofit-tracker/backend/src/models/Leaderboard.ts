import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    team: { type: String, default: 'Unassigned' },
    score: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);

export default Leaderboard;
