// SPECIAL FILES CONCEPT: loading.tsx is a special Next.js file that shows
// automatically while page.tsx is fetching data.
// Next.js wraps the page in a React <Suspense> boundary and renders this
// component as the fallback — no manual Suspense setup needed.
// This creates an instant loading state on navigation.

import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'

export default function MoviesLoading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <Skeleton className="h-9 w-40" />
        <Skeleton className="mt-2 h-5 w-48" />
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            {/* Skeleton for the poster image */}
            <Skeleton className="aspect-2/3 w-full rounded-none" />
            <CardContent className="p-3">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="mt-1 h-4 w-12" />
              <div className="mt-2 flex gap-1">
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
