import { Skeleton } from '@/components/Skeleton'

// What /home looks like while the session, the profile and the avatar load:
// the scene, then the checklist.
export function HomeSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Cargando" className="w-full space-y-5 pt-3">
      <Skeleton className="mx-auto aspect-[4/3] w-[min(100%,calc(38dvh*4/3))] rounded-2xl" />
      <div className="space-y-2">
        <Skeleton className="h-6 w-40 rounded-md" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
      </div>
      <div className="space-y-5 py-2">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-10 w-1 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-2/3 rounded-md" />
              <Skeleton className="h-3 w-1/2 rounded-md" />
            </div>
            <Skeleton className="h-9 w-[3.75rem] rounded-full" />
          </div>
        ))}
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  )
}
