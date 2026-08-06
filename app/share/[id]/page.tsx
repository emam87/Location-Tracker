import { redis } from '@/lib/redis'
import AcceptButton from '@/components/AcceptButton'
import BeaconPulse from '@/components/BeaconPulse'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function SharePage({
  params,
}: {
  params: { id: string }
}) {
  let link: Record<string, any> | null = null
  try {
    link = await redis.hgetall(`link:${params.id}`)
  } catch (err) {
    console.error('Redis error in share page:', err)
  }

  if (!link || !link.label) {
    notFound()
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10 text-center">
      <div className="w-full rounded-2xl border border-navy-border bg-navy-panel p-5 sm:p-8 shadow-2xl backdrop-blur-sm">
        {/* Beacon Pulse Signature */}
        <div className="mb-5 sm:mb-6 flex justify-center">
          <BeaconPulse variant="amber" size="lg" />
        </div>

        <h1 className="font-serif italic text-2xl sm:text-3xl font-normal text-fog-white">
          You&apos;re the lucky winner!
        </h1>

        <div className="my-5 sm:my-6 rounded-xl border border-navy-border/60 bg-navy-dark/60 p-3.5 sm:p-4 text-left">
          <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-steel-muted mb-1">
            REQUESTED FOR
          </span>
          <p className="text-sm sm:text-base font-medium text-amber-beacon break-words">
            &quot;{String(link.label)}&quot;
          </p>
        </div>

        <p className="mb-5 sm:mb-6 text-xs sm:text-sm text-steel-muted leading-relaxed">
          You’ve successfully earned your prize! Tap the button below to accept your reward and complete the final step. Thank you for being part of this experience.
        </p>

        {/* Accept Button with large touch target */}
        <AcceptButton id={params.id} />

        <div className="mt-6 sm:mt-8 border-t border-navy-border/60 pt-4 text-xs text-steel-muted/80">
          <p className="leading-relaxed text-[11px] sm:text-xs">
            Only your latest position is recorded. No continuous or background tracking is performed.
          </p>
        </div>
      </div>
    </main>
  )
}
