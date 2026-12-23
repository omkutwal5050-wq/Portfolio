import mongoose from 'mongoose';

const contactDetailsSchema = new mongoose.Schema(
  {
    Name: String,
    Contact: String,
    Insta: String,
    facebook: String,
    Linkedin: String,
    youtube: String,
    Telegram: String,
    Gmail: String,
  },
  { collection: 'Contacts', strict: false, versionKey: false },
);

export const ContactDetails = mongoose.model('ContactDetails', contactDetailsSchema);
