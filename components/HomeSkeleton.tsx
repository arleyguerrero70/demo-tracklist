import { Skeleton } from '@/components/Skeleton'

// What /home looks like while the session, the profile and the avatar load.
export function HomeSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Cargando" className="w-full space-y-6">
      <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
      <div className="space-y-3">
        <Skeleton className="h-8 w-2/3 rounded-lg" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-12 w-36 rounded-2xl" />
        <Skeleton className="h-12 w-36 rounded-2xl" />
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  )
}
