'use client'

import { useEffect } from 'react'
import BeaconPulse from '@/components/BeaconPulse'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Unhandled Application Error:', error)
  }, [error])

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-10 text-center">
      <div className="w-full rounded-2xl border border-navy-border bg-navy-panel p-8 shadow-2xl backdrop-blur-sm">
        <BeaconPulse variant="amber" size="md" className="mb-4 mx-auto" />
        <h2 className="font-serif italic text-2xl font-normal text-fog-white">
          Signal Interrupted
        </h2>
        <p className="mt-2 text-sm text-steel-muted">
          An unexpected error occurred while processing this request.
        </p>
        {error?.message && (
          <p className="mt-3 rounded-lg border border-coral-error/20 bg-coral-error/10 px-3 py-2 text-xs font-mono text-coral-error break-words">
            {error.message}
          </p>
        )}
        <button
          onClick={() => reset()}
          className="mt-6 rounded-full bg-amber-beacon px-6 py-2.5 text-sm font-bold text-navy-dark shadow-[0_0_15px_rgba(245,166,35,0.25)] transition-all hover:bg-amber-beacon/90"
        >
          Retry Connection
        </button>
      </div>
    </main>
  )
}
