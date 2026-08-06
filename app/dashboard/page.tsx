import { redis } from '@/lib/redis'
import CreateLinkForm from '@/components/CreateLinkForm'
import LinkCard from '@/components/LinkCard'
import SignOutButton from '@/components/SignOutButton'
import BeaconPulse from '@/components/BeaconPulse'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const ids = ((await redis.smembers('links')) as string[]) || []

  const items = await Promise.all(
    ids.map(async (id) => {
      const link = await redis.hgetall(`link:${id}`)
      const location = await redis.hgetall(`location:${id}`)
      return { id, link, location }
    })
  )

  items.sort(
    (a: any, b: any) =>
      (Number(b.link?.createdAt) || 0) - (Number(a.link?.createdAt) || 0)
  )

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 sm:px-6 py-6 sm:py-10">
      {/* Top Bar */}
      <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-navy-border/60 pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <BeaconPulse variant="amber" size="sm" />
          <h1 className="font-serif italic text-xl sm:text-2xl font-normal text-fog-white">
            Beacon Control Center
          </h1>
        </div>
        <SignOutButton />
      </div>

      {/* Generator Section */}
      <CreateLinkForm />

      {/* Links List Section */}
      <div className="mt-8 sm:mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-steel-muted">
            Active Targets & Devices ({items.length})
          </h2>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-navy-border p-6 sm:p-8 text-center">
            <BeaconPulse variant="amber" size="md" className="mx-auto mb-3" />
            <p className="text-sm text-steel-muted">
              No share links created yet. Generate your first target link above.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5 sm:gap-4">
            {items.map((item) => (
              <LinkCard key={item.id} item={item as any} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
