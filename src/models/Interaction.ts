import { Schema, model } from 'mongoose';
const InteractionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  articleId: { type: Schema.Types.ObjectId, ref: 'Article', required: true },
  interactionType: { type: String, enum: ['view','like'], required: true },
  createdAt: { type: Date, default: Date.now },
});
InteractionSchema.index({ articleId: 1, interactionType: 1 });
export default model('Interaction', InteractionSchema);
