'use client'

interface BeaconPulseProps {
  variant?: 'amber' | 'teal'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

export default function BeaconPulse({
  variant = 'amber',
  size = 'md',
  label,
  className = '',
}: BeaconPulseProps) {
  const isAmber = variant === 'amber'

  const sizeClasses = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-5 h-5',
  }

  const pingSizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-5 h-5',
  }

  const dotColor = isAmber ? 'bg-amber-beacon' : 'bg-teal-signal'
  const ringColor = isAmber ? 'border-amber-beacon/60' : 'border-teal-signal/60'
  const glowColor = isAmber ? 'shadow-[0_0_12px_rgba(245,166,35,0.6)]' : 'shadow-[0_0_12px_rgba(56,217,201,0.6)]'

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
        {/* Outer Ring 1 */}
        <span
          className={`absolute rounded-full border ${ringColor} ${pingSizes[size]} animate-ping-stagger-1`}
        />
        {/* Outer Ring 2 */}
        <span
          className={`absolute rounded-full border ${ringColor} ${pingSizes[size]} animate-ping-stagger-2`}
        />
        {/* Core Dot */}
        <span className={`relative rounded-full ${dotColor} ${sizeClasses[size]} ${glowColor}`} />
      </div>
      {label && (
        <span
          className={`text-xs font-medium tracking-wide uppercase ${
            isAmber ? 'text-amber-beacon' : 'text-teal-signal'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  )
}
