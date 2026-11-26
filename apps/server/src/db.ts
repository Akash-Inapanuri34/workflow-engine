import mongoose from 'mongoose';
import { Redis } from 'ioredis';
import { config } from './config.js';

export const redis = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });
export const connectDb = () => mongoose.connect(config.MONGO_URI);