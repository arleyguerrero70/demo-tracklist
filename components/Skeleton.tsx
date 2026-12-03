// The one placeholder for anything that loads later (text, buttons, images, scenes).
// Give it a size and a shape with classes: <Skeleton className="h-4 w-32 rounded-md" />
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />
}
