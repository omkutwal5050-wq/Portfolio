import mongoose from 'mongoose';

const metricSchema = new mongoose.Schema(
  { label: { type: String, required: true }, value: { type: String, required: true } },
  { _id: false },
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, default: '', trim: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['live', 'in-progress', 'archived'], default: 'in-progress' },
    category: { type: String, default: 'Web App', trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    skills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    role: { type: String, default: '', trim: true },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    links: {
      live: { type: String, default: '' },
      repo: { type: String, default: '' },
      demo: { type: String, default: '' },
      video: { type: String, default: '' },
      caseStudy: { type: String, default: '' },
    },
    coverUrl: { type: String, default: '' },
    gallery: [{ type: String }],
    colorFrom: { type: String, default: '#7c3aed' },
    colorTo: { type: String, default: '#06b6d4' },
    highlights: [{ type: String }],
    metrics: [metricSchema],
  },
  { timestamps: true, strict: 'throw' },
);

projectSchema.index({ visible: 1, featured: -1, order: 1 });
projectSchema.index({ title: 'text', tagline: 'text', description: 'text' });

export const Project = mongoose.model('Project', projectSchema);
