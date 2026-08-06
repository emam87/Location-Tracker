'use client'

import { useState } from 'react'

export default function AcceptButton({ id }: { id: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  )
  const [message, setMessage] = useState('')

  function handleClick() {
    if (!('geolocation' in navigator)) {
      setStatus('error')
      setMessage('Your browser does not support location services.')
      return
    }

    setStatus('loading')
    setMessage('Processing your request — this can take a few seconds…')

    let watchId: number | null = null
    let timerId: NodeJS.Timeout | null = null
    let bestPosition: GeolocationPosition | null = null
    let finished = false

    const cleanup = () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
        watchId = null
      }
      if (timerId !== null) {
        clearTimeout(timerId)
        timerId = null
      }
    }

    const sendBestPosition = async (pos: GeolocationPosition) => {
      if (finished) return
      finished = true
      cleanup()

      try {
        const res = await fetch(`/api/location/${id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
        })

        if (!res.ok) throw new Error('Save failed')

        const acc = Math.round(pos.coords.accuracy)
        setStatus('success')
        setMessage(`Reward accepted successfully (accurate to ±${acc}m) ✅`)
      } catch {
        setStatus('error')
        setMessage('Failed to process request. Please try again.')
      }
    }

    // Set 12-second maximum sampling window
    timerId = setTimeout(() => {
      if (bestPosition) {
        sendBestPosition(bestPosition)
      } else if (!finished) {
        finished = true
        cleanup()
        setStatus('error')
        setMessage('Unable to process. Please ensure location services are enabled.')
      }
    }, 12000)

    watchId = navigator.geolocation.watchPosition(
      (position) => {
        if (finished) return

        // Track reading with the best (smallest) accuracy in meters
        if (
          !bestPosition ||
          position.coords.accuracy < bestPosition.coords.accuracy
        ) {
          bestPosition = position
        }

        // If accuracy is <= 20 meters, stop watching immediately and transmit
        if (position.coords.accuracy <= 20) {
          sendBestPosition(position)
        }
      },
      (err) => {
        if (finished) return

        if (!bestPosition) {
          finished = true
          cleanup()
          setStatus('error')
          if (err.code === err.PERMISSION_DENIED) {
            setMessage('Permission denied. Could not complete verification.')
          } else {
            setMessage('Unable to process. Please ensure location services are enabled.')
          }
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    )
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <button
        onClick={handleClick}
        disabled={status === 'loading' || status === 'success'}
        className="w-full min-h-[56px] rounded-full bg-amber-beacon px-8 py-4 text-base font-bold text-navy-dark shadow-[0_0_20px_rgba(245,166,35,0.3)] transition-all hover:bg-amber-beacon/90 hover:shadow-[0_0_25px_rgba(245,166,35,0.45)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="h-5 w-5 animate-spin text-navy-dark"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Processing Reward...
          </span>
        ) : status === 'success' ? (
          '✓ Accepted'
        ) : (
          'Accept'
        )}
      </button>
      {message && (
        <p
          className={`text-sm font-medium ${
            status === 'error'
              ? 'text-coral-error'
              : status === 'loading'
              ? 'text-amber-beacon'
              : 'text-teal-signal'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  )
}
