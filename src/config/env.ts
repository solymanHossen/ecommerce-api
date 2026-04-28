const dotenvFlow = require('dotenv-flow')
import { z } from 'zod'

dotenvFlow.config()

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  MONGODB_URI: z.string().min(1),
  POSTGRES_URL: z.string().optional(),
  JWT_SECRET: z.string().min(8),
  JWT_REFRESH_SECRET: z.string().min(8),
  LOG_LEVEL: z.string().optional(),
})

export const env = envSchema.parse(process.env)

export default env
