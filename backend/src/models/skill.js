import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    level: { type: Number, min: 1, max: 5, default: 3 },
    years: { type: Number, min: 0, default: 0 },
    icon: { type: String, default: '' },
    color: { type: String, default: '#06b6d4' },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    projectCount: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true, strict: 'throw' },
);

skillSchema.index({ category: 1, order: 1 });

export const Skill = mongoose.model('Skill', skillSchema);
