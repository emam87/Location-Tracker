'use client'

import { useState } from 'react'
import BeaconPulse from './BeaconPulse'

type Item = {
  id: string
  link: { label?: string; createdAt?: number }
  location?: {
    lat?: number
    lng?: number
    accuracy?: number
    timestamp?: number
    device?: string
  }
}

export default function LinkCard({ item }: { item: Item }) {
  const [copied, setCopied] = useState(false)

  function copyLink() {
    const shareUrl = `${window.location.origin}/share/${item.id}`
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const hasLocation = item.location && item.location.lat !== undefined && item.location.lng !== undefined
  const timestamp = item.location?.timestamp ? Number(item.location.timestamp) : 0
  
  // Active if updated in the last 5 minutes (300,000 ms)
  const isRecent = hasLocation && timestamp > 0 && Date.now() - timestamp < 5 * 60 * 1000

  return (
    <div className="group rounded-2xl border border-navy-border bg-navy-panel p-5 shadow-lg transition-all duration-200 hover:border-navy-border/80 hover:shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-border/60 pb-4">
        <div className="flex items-center gap-3">
          {isRecent ? (
            <BeaconPulse variant="teal" size="sm" />
          ) : (
            <div className="h-2.5 w-2.5 rounded-full bg-steel-muted/40" />
          )}
          <h2 className="text-lg font-semibold tracking-tight text-fog-white">
            {item.link?.label || 'Untitled Link'}
          </h2>
        </div>
        <button
          onClick={copyLink}
          className="inline-flex items-center gap-1.5 rounded-full border border-navy-border bg-navy-dark/60 px-3.5 py-1.5 text-xs font-medium text-steel-muted transition-all hover:border-amber-beacon/40 hover:text-amber-beacon"
        >
          {copied ? (
            <span className="text-teal-signal font-semibold">✓ Copied to clipboard</span>
          ) : (
            <>
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                />
              </svg>
              <span>Copy link</span>
            </>
          )}
        </button>
      </div>

      {hasLocation ? (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-navy-border/80 bg-navy-dark/80 p-3.5 font-mono text-sm">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <span className="text-steel-muted/80 text-xs block uppercase tracking-wider">LATITUDE</span>
                <span className="font-semibold text-teal-signal">{Number(item.location?.lat).toFixed(6)}°</span>
              </div>
              <div>
                <span className="text-steel-muted/80 text-xs block uppercase tracking-wider">LONGITUDE</span>
                <span className="font-semibold text-teal-signal">{Number(item.location?.lng).toFixed(6)}°</span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between border-t border-navy-border/40 pt-2 text-xs text-steel-muted">
              <span>
                ACCURACY:{' '}
                <strong className="text-fog-white">
                  {item.location?.accuracy
                    ? `±${Math.round(Number(item.location.accuracy))}m`
                    : 'Unknown'}
                </strong>
              </span>
              <span>
                {timestamp > 0 ? new Date(timestamp).toLocaleString() : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <a
              href={`https://www.google.com/maps?q=${item.location?.lat},${item.location?.lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-beacon transition-colors hover:text-amber-beacon/80"
            >
              <span>View on Google Maps</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            {isRecent && (
              <span className="text-xs text-teal-signal font-medium uppercase tracking-wider">
                Live Signal
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-navy-border/60 p-4 text-sm text-steel-muted">
          <span>No location received yet. Send link to target device.</span>
        </div>
      )}
    </div>
  )
}
