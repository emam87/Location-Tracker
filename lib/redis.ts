import { Redis } from '@upstash/redis'

const url =
  process.env.UPSTASH_REDIS_REST_URL ||
  process.env.KV_REST_API_URL ||
  'https://placeholder-redis.upstash.io'

const token =
  process.env.UPSTASH_REDIS_REST_TOKEN ||
  process.env.KV_REST_API_TOKEN ||
  'placeholder-token'

export const redis = new Redis({ url, token })
