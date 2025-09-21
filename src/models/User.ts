import { Schema, model } from 'mongoose';
const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  interests: [String],
  createdAt: { type: Date, default: Date.now },
});
export default model('User', UserSchema);
