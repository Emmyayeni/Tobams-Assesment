import { Schema, model } from 'mongoose';
const ArticleSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: String,
  summary: { type: String, default: null },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
ArticleSchema.index({ tags: 1 });
export default model('Article', ArticleSchema);
