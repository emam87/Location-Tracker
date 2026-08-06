'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BeaconPulse from '@/components/BeaconPulse'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.push('/dashboard')
        router.refresh()
      } else {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Invalid password. Access denied.')
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-12">
      <div className="w-full rounded-2xl border border-navy-border bg-navy-panel p-8 shadow-2xl backdrop-blur-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <BeaconPulse variant="amber" size="md" className="mb-3" />
          <h1 className="font-serif italic text-3xl font-normal text-fog-white">
            Beacon Owner Login
          </h1>
          <p className="mt-1 text-xs text-steel-muted">
            Enter your admin password to access the location dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-muted">
              Master Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full rounded-full border border-navy-border bg-navy-dark px-5 py-3.5 text-fog-white placeholder-steel-muted/50 outline-none transition-all focus:border-amber-beacon focus:ring-1 focus:ring-amber-beacon"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-coral-error/20 bg-coral-error/10 px-4 py-2.5 text-center text-xs font-medium text-coral-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-amber-beacon px-6 py-3 font-bold text-navy-dark shadow-[0_0_15px_rgba(245,166,35,0.25)] transition-all hover:bg-amber-beacon/90 hover:shadow-[0_0_20px_rgba(245,166,35,0.4)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>

      <a
        href="/"
        className="mt-8 text-xs text-steel-muted transition-colors hover:text-fog-white"
      >
        ← Back to landing page
      </a>
    </main>
  )
}
