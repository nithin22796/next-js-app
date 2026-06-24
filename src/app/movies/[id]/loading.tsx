// SPECIAL FILES CONCEPT: loading.tsx inside [id]/ shows while the movie
// detail page is fetching. Each route segment can have its own loading UI.
// This one shows a skeleton of the full detail layout.

import { Skeleton } from '@/components/ui/skeleton'

export default function MovieDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Back link skeleton */}
      <Skeleton className="mb-8 h-5 w-28" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {/* Poster skeleton */}
        <Skeleton className="aspect-2/3 w-full rounded-xl md:col-span-1" />

        {/* Details skeleton */}
        <div className="md:col-span-2">
          {/* Genre badges */}
          <div className="mb-3 flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>

          {/* Title */}
          <Skeleton className="mb-2 h-10 w-3/4" />

          {/* Year */}
          <Skeleton className="mb-6 h-5 w-16" />

          {/* Rating */}
          <Skeleton className="mb-6 h-12 w-32" />

          {/* Description */}
          <div className="mb-8 space-y-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Skeleton className="h-10 w-36" />
            <Skeleton className="h-10 w-20" />
          </div>
        </div>
      </div>

      {/* Related movies skeleton */}
      <div className="mt-16">
        <Skeleton className="mb-6 h-7 w-48" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-2/3 w-full rounded-lg" />
              <Skeleton className="mt-2 h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
