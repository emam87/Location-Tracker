'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global Error:', error)
  }, [error])

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0B1220] text-[#E9EDF5] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-[#1E293F] bg-[#121B2E] p-8 text-center shadow-2xl">
          <h1 className="text-2xl font-bold text-[#FF6B6B]">Global Error</h1>
          <p className="mt-2 text-sm text-[#8793AA]">
            An essential component failed to load.
          </p>
          <button
            onClick={() => reset()}
            className="mt-6 rounded-full bg-[#F5A623] px-6 py-2.5 text-sm font-bold text-[#0B1220]"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
