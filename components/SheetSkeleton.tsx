// What the bottom sheet looks like while its data loads, so the page does not show an
// empty panel and then jump. The shapes follow the real forms (/hello and /avatar).

function Bone({ className }: { className: string }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />
}

function TitleBlock() {
  return (
    <div className="space-y-3">
      <Bone className="h-8 w-3/4 rounded-lg" />
      <Bone className="h-4 w-full rounded-md" />
      <Bone className="h-4 w-2/3 rounded-md" />
    </div>
  )
}

function Field() {
  return (
    <div className="space-y-2">
      <Bone className="h-4 w-24 rounded-md" />
      <Bone className="h-12 w-full rounded-xl" />
    </div>
  )
}

function Chips({ count }: { count: number }) {
  return (
    <div className="space-y-2">
      <Bone className="h-4 w-20 rounded-md" />
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
        {Array.from({ length: count }, (_, i) => (
          <Bone key={i} className="h-[46px] rounded-[10px]" />
        ))}
      </div>
    </div>
  )
}

function Dots() {
  return (
    <div className="space-y-3">
      <Bone className="h-4 w-28 rounded-md" />
      <div className="flex items-center justify-between">
        {Array.from({ length: 5 }, (_, i) => (
          <Bone key={i} className="size-[46px] rounded-full" />
        ))}
      </div>
    </div>
  )
}

export function SheetSkeleton({ variant }: { variant: 'hello' | 'avatar' }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Cargando"
      className="sheet relative mx-auto mt-auto w-full max-w-md space-y-6 px-6 pb-8 pt-8"
    >
      <TitleBlock />
      {variant === 'hello' ? (
        <>
          <Field />
          <Chips count={3} />
          <Field />
          <Dots />
          <div className="space-y-3">
            <Bone className="h-14 w-full rounded-2xl" />
            <Bone className="h-12 w-full rounded-2xl" />
          </div>
        </>
      ) : (
        <>
          <Bone className="mx-auto aspect-[200/264] w-48 rounded-2xl" />
          <Chips count={2} />
          <Dots />
          <Dots />
          <Chips count={2} />
          <Bone className="h-14 w-full rounded-2xl" />
        </>
      )}
      <span className="sr-only">Cargando…</span>
    </div>
  )
}
