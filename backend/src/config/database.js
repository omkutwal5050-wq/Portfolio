import mongoose from 'mongoose';
import { config } from './env.js';

export const portfolioDatabaseName = 'Portfolio';

export async function connectDatabase() {
  await mongoose.connect(config.MONGO_URI, { dbName: portfolioDatabaseName });
  console.info(`MongoDB connected to ${portfolioDatabaseName}.`);
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
