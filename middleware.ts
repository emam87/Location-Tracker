import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE } from '@/lib/auth'

export function middleware(req: NextRequest) {
  const session = req.cookies.get(SESSION_COOKIE)?.value
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

  if (session !== adminPassword) {
    if (req.nextUrl.pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/locations/:path*', '/api/link/:path*'],
}
