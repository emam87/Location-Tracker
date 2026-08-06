'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CreateLinkForm() {
  const [label, setLabel] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!label.trim()) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label }),
      })

      if (res.ok) {
        setLabel('')
        router.refresh()
      } else {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to create link')
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-navy-border bg-navy-panel p-4 sm:p-5 shadow-xl transition-all duration-200">
      <h2 className="mb-3 text-xs sm:text-sm font-medium tracking-wide uppercase text-steel-muted">
        Generate Share Link
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Second Phone, Alex, Work Tablet"
            className="w-full rounded-full border border-navy-border bg-navy-dark px-4 sm:px-5 py-3 text-sm sm:text-base text-fog-white placeholder-steel-muted/60 outline-none transition-all focus:border-amber-beacon focus:ring-1 focus:ring-amber-beacon"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !label.trim()}
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full bg-amber-beacon px-7 py-3 font-semibold text-navy-dark shadow-[0_0_15px_rgba(245,166,35,0.25)] transition-all hover:bg-amber-beacon/90 hover:shadow-[0_0_20px_rgba(245,166,35,0.4)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Create Link'}
        </button>
      </form>
      {error && <p className="mt-2 text-xs sm:text-sm text-coral-error">{error}</p>}
    </div>
  )
}
