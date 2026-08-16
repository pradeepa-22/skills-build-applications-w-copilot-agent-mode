import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    duration: { type: Number, default: 30 },
    focus: { type: String, default: 'Strength' },
    difficulty: { type: String, default: 'Beginner' },
  },
  { timestamps: true },
);

const Workout = mongoose.model('Workout', workoutSchema);

export default Workout;
