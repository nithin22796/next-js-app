// DATA FETCHING CONCEPT: ISR — Incremental Static Regeneration.
// export const revalidate = 60 tells Next.js to rebuild this page
// in the background every 60 seconds.
//
// How it works:
// 1. First visitor → page is built and cached
// 2. Next 59 seconds → all visitors get the cached version (fast)
// 3. After 60 seconds → next visitor triggers a background rebuild
// 4. While rebuilding → old version stays live
// 5. Once done → new version is cached
//
// The "Last updated" timestamp below proves the page is being rebuilt —
// refresh after 60 seconds and it will change.

export const revalidate = 60

import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { movies } from '@/data/movies'

export default function NowPlayingPage() {
  const nowPlaying = movies.filter(m => m.status === 'now-playing')
  const lastUpdated = new Date().toLocaleTimeString()

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Now Playing</h1>
        <p className="mt-2 text-sm text-zinc-400">
          This page uses ISR — rebuilt every 60 seconds.{' '}
          <span className="font-medium text-zinc-600">Last updated: {lastUpdated}</span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {nowPlaying.map(movie => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <Card className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative aspect-2/3 w-full">
                <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
                <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs font-bold text-amber-400">
                  ★ {movie.rating}
                </div>
              </div>
              <CardContent className="p-3">
                <p className="truncate font-semibold text-zinc-900">{movie.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{movie.year}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {movie.genre.map(g => (
                    <Badge key={g} variant="secondary" className="text-xs">{g}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
