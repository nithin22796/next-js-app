// ROUTING CONCEPT: This file is at src/app/page.tsx — making it the / route.
// In Next.js App Router, a file named page.tsx inside any folder becomes a URL.
// app/page.tsx → /
// No route configuration needed. The file system is the router.

import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { getFeaturedMovies, movies } from '@/data/movies'

export default function HomePage() {
  const featured = getFeaturedMovies()
  const nowPlaying = movies.filter(m => m.status === 'now-playing').slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="bg-linear-to-b from-zinc-900 to-zinc-800 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-amber-400">
            Your movie guide
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight">
            Discover films that
            <br />
            <span className="text-amber-400">stay with you.</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-zinc-400">
            Browse trending movies, explore by genre, and find your next favourite film — all in one place.
          </p>
          <div className="flex gap-4">
            <Link
              href="/movies"
              className={cn(buttonVariants({ size: 'lg' }), 'bg-amber-500 text-zinc-900 hover:bg-amber-400')}
            >
              Browse Movies
            </Link>
            <Link
              href="/genres"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'border-zinc-600 text-white hover:bg-zinc-700')}
            >
              Browse Genres
            </Link>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Trending Now</h2>
            <Link href="/movies" className="text-sm font-medium text-amber-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {featured.map(movie => (
              <Link key={movie.id} href={`/movies/${movie.id}`}>
                <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                  <div className="relative aspect-2/3 w-full">
                    <Image
                      src={movie.poster}
                      alt={movie.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-3">
                    <p className="truncate font-semibold text-zinc-900">{movie.title}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs text-zinc-500">{movie.year}</span>
                      <span className="text-xs font-bold text-amber-600">★ {movie.rating}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Now Playing */}
      <section className="bg-zinc-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-zinc-900">Now Playing</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {nowPlaying.map(movie => (
              <Link key={movie.id} href={`/movies/${movie.id}`}>
                <Card className="flex overflow-hidden transition-shadow hover:shadow-md">
                  <div className="relative h-32 w-24 shrink-0">
                    <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
                  </div>
                  <CardContent className="flex flex-col justify-center p-4">
                    <p className="font-semibold text-zinc-900">{movie.title}</p>
                    <p className="mt-1 text-xs text-zinc-500">{movie.year}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {movie.genre.map(g => (
                        <Badge key={g} variant="secondary" className="text-xs">
                          {g}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
