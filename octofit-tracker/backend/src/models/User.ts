import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    role: { type: String, default: 'Student' },
    team: { type: String, default: 'Unassigned' },
  },
  { timestamps: true },
);

const User = mongoose.model('User', userSchema);

export default User;
