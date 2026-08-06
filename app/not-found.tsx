import BeaconPulse from '@/components/BeaconPulse'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-10 text-center">
      <div className="w-full rounded-2xl border border-navy-border bg-navy-panel p-8 shadow-2xl backdrop-blur-sm">
        <BeaconPulse variant="amber" size="md" className="mb-4 mx-auto" />
        <h2 className="font-serif italic text-2xl font-normal text-fog-white">
          Link Not Found
        </h2>
        <p className="mt-2 text-sm text-steel-muted">
          The requested share link does not exist or has expired.
        </p>
        <a
          href="/"
          className="mt-6 inline-block rounded-full bg-amber-beacon px-6 py-2.5 text-sm font-bold text-navy-dark shadow-[0_0_15px_rgba(245,166,35,0.25)] transition-all hover:bg-amber-beacon/90"
        >
          Return Home
        </a>
      </div>
    </main>
  )
}
