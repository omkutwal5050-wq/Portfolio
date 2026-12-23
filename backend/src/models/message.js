import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    subject: { type: String, default: '', trim: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now, expires: '180d' },
  },
  { timestamps: false, strict: 'throw' },
);

export const Message = mongoose.model('Message', messageSchema);
