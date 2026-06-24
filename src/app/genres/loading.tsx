// SPECIAL FILES CONCEPT: loading.tsx for the /genres route.
// Each route segment can define its own loading skeleton —
// only this segment shows a skeleton during navigation to /genres.
// Segments that are already visible (like the Navbar from layout.tsx)
// remain interactive while this loading state is shown.

import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'

export default function GenresLoading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <Skeleton className="h-9 w-52" />
        <Skeleton className="mt-2 h-5 w-56" />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="flex flex-col p-6">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="mt-1 h-4 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
