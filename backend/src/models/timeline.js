import mongoose from 'mongoose';

const timelineSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    kind: { type: String, enum: ['experience', 'education', 'achievement', 'certification'], required: true },
    title: { type: String, required: true, trim: true },
    org: { type: String, default: '', trim: true },
    type: { type: String, default: '', trim: true },
    start: { type: Date, default: null },
    end: { type: Date, default: null },
    date: { type: Date, default: null },
    degree: { type: String, default: '', trim: true },
    field: { type: String, default: '', trim: true },
    grade: { type: String, default: '', trim: true },
    issuer: { type: String, default: '', trim: true },
    description: { type: String, default: '' },
    link: { type: String, default: '' },
    image: { type: String, default: '' },
    credentialUrl: { type: String, default: '' },
    skills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    visible: { type: Boolean, default: true },
  },
  { timestamps: true, strict: 'throw' },
);

timelineSchema.index({ kind: 1, end: -1, date: -1 });

export const TimelineItem = mongoose.model('TimelineItem', timelineSchema);
