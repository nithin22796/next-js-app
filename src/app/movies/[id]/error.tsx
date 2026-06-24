'use client'

// SPECIAL FILES CONCEPT: error.tsx must be a Client Component ("use client").
// It wraps the page in a React Error Boundary. When the page throws an error
// (network failure, unexpected data, etc.), Next.js renders this component
// instead of crashing the entire page.
//
// In Next.js 16+, the retry prop is named `unstable_retry` instead of `reset`.
// It re-fetches the data and re-renders the segment — giving users a way out
// without a full page refresh.

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function MovieDetailError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    // In production, log to an error monitoring service (Sentry, LogRocket, etc.)
    console.error('[MovieDetail Error]', error)
  }, [error])

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-6 py-32 text-center">
      <div className="mb-6 text-6xl">🎬</div>
      <h2 className="mb-3 text-2xl font-bold text-zinc-900">
        Something went wrong
      </h2>
      <p className="mb-2 text-zinc-500">
        We couldn&apos;t load this movie. It might be a temporary issue.
      </p>
      {/* In development, show the actual error message for debugging */}
      {process.env.NODE_ENV === 'development' && (
        <p className="mb-6 rounded bg-red-50 px-4 py-2 text-sm text-red-600">
          {error.message}
        </p>
      )}
      <div className="flex gap-3">
        <Button
          onClick={() => unstable_retry()}
          className="bg-amber-500 text-zinc-900 hover:bg-amber-400"
        >
          Try again
        </Button>
        <Button
          variant="outline"
          onClick={() => window.history.back()}
        >
          Go back
        </Button>
      </div>
    </div>
  )
}
