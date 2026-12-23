import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true, immutable: true },
    fullName: { type: String, required: true, trim: true },
    headline: { type: String, default: 'Full Stack Developer', trim: true },
    bio: { type: String, default: '', trim: true },
    shortBio: { type: String, default: '', trim: true },
    location: { type: String, default: 'Pune, India', trim: true },
    university: { type: String, default: 'MIT-ADT University', trim: true },
    degree: { type: String, default: 'B.Tech CSE · Year 2', trim: true },
    photoUrl: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    email: { type: String, default: '', trim: true, lowercase: true },
    phone: { type: String, default: '', trim: true },
    socials: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      x: { type: String, default: '' },
      instagram: { type: String, default: '' },
      leetcode: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
      telegram: { type: String, default: '' },
    },
    availability: { type: String, enum: ['open', 'busy', 'closed', 'unspecified'], default: 'unspecified' },
  },
  { timestamps: true, strict: 'throw' },
);

export const Profile = mongoose.model('Profile', profileSchema);
