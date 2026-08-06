import BeaconPulse from '@/components/BeaconPulse'

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-16 text-center">
      <div className="mb-6 flex items-center justify-center">
        <BeaconPulse variant="amber" size="lg" />
      </div>

      <h1 className="font-serif italic text-4xl font-normal tracking-tight text-fog-white sm:text-5xl">
        Beacon
      </h1>
      
      <p className="mt-2 text-xs sm:text-sm uppercase tracking-widest font-semibold text-amber-beacon">
        Consent-Based Location Sharing
      </p>

      <div className="mt-6 sm:mt-8 rounded-2xl border border-navy-border bg-navy-panel p-5 sm:p-7 shadow-xl backdrop-blur-sm">
        <p className="text-sm sm:text-base text-fog-white/90 leading-relaxed">
          A private, consent-driven tool to share your real-time location with devices or individuals you trust — such as a secondary phone or trusted friend.
        </p>

        <div className="mt-5 sm:mt-6 border-t border-navy-border/60 pt-4 sm:pt-5">
          <p className="text-xs text-steel-muted leading-normal">
            Location coordinates are transmitted strictly after explicit browser authorization. No background tracking or unsolicited data collection occurs.
          </p>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 w-full sm:w-auto">
        <a
          href="/login"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-amber-beacon px-8 py-4 text-base font-bold text-navy-dark shadow-[0_0_20px_rgba(245,166,35,0.3)] transition-all hover:bg-amber-beacon/90 hover:shadow-[0_0_25px_rgba(245,166,35,0.45)] active:scale-[0.98]"
        >
          Owner Dashboard Login →
        </a>
      </div>

      <footer className="mt-12 sm:mt-16 text-xs text-steel-muted/60">
        Beacon Radar System • End-to-End Consent Protocol
      </footer>
    </main>
  )
}
