import dotenv from 'dotenv';
import { z } from 'zod';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

console.log('DEBUG env check:', {
  MONGO_URI: process.env.MONGO_URI ? 'Added✅' : 'missing ❌',
  JWT_SECRET: process.env.JWT_SECRET ? 'Added✅' : 'missing ❌',
  CLIENT_URL: process.env.CLIENT_URL ? 'Added✅' : 'missing ❌',
});

const envSchema = z.object({
  PORT: z.string().default('5000'),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  JWT_SECRET: z.string().min(20, 'JWT_SECRET must be at least 20 chars'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  CLIENT_URL: z.string().url(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;