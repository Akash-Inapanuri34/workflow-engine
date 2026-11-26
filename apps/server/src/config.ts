import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  MONGO_URI: z.string(),
  REDIS_URL: z.string(),
  ADMIN_TOKEN: z.string().min(16),
  PORT: z.coerce.number().default(4000),
});
export const config = schema.parse(process.env);