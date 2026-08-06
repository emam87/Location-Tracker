import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'

export const dynamic = 'force-dynamic'

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const exists = await redis.sismember('links', id)

    if (!exists) {
      return NextResponse.json({ error: 'Invalid link' }, { status: 404 })
    }

    const body = await req.json().catch(() => null)
    if (!body || typeof body.lat !== 'number' || typeof body.lng !== 'number') {
      return NextResponse.json({ error: 'Invalid location data' }, { status: 400 })
    }

    const device = req.headers.get('user-agent') || 'unknown'

    await redis.hset(`location:${id}`, {
      lat: body.lat,
      lng: body.lng,
      accuracy: body.accuracy ?? null,
      timestamp: Date.now(),
      device,
    })

    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error('API /api/location/[id] error:', err)
    return NextResponse.json({ error: 'Failed to update location' }, { status: 500 })
  }
}
