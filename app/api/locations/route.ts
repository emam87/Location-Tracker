import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export async function GET() {
  const ids = ((await redis.smembers('links')) as string[]) || []

  const results = await Promise.all(
    ids.map(async (id) => {
      const link = await redis.hgetall(`link:${id}`)
      const location = await redis.hgetall(`location:${id}`)
      return { id, link, location }
    })
  )

  results.sort(
    (a: any, b: any) => (Number(b.link?.createdAt) || 0) - (Number(a.link?.createdAt) || 0)
  )

  return NextResponse.json({ results })
}
