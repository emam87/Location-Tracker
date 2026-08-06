import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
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
  } catch (err: any) {
    console.error('API /api/locations error:', err)
    return NextResponse.json({ error: 'Database connection failed', results: [] }, { status: 500 })
  }
}
