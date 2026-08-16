import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    user: { type: String, required: true },
    type: { type: String, required: true },
    date: { type: String, required: true },
    duration: { type: Number, default: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true },
);

const Activity = mongoose.model('Activity', activitySchema);

export default Activity;
