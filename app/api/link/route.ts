import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'
import { generateId } from '@/lib/id'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const { label } = await req.json().catch(() => ({ label: '' }))

    if (!label || typeof label !== 'string' || label.trim().length === 0) {
      return NextResponse.json({ error: 'Label is required' }, { status: 400 })
    }

    const id = generateId()

    await redis.sadd('links', id)
    await redis.hset(`link:${id}`, {
      id,
      label: label.trim(),
      createdAt: Date.now(),
    })

    return NextResponse.json({ id })
  } catch (err: any) {
    console.error('API /api/link error:', err)
    return NextResponse.json({ error: 'Failed to create link' }, { status: 500 })
  }
}
