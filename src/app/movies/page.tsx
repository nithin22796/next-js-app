// ROUTING CONCEPT: This file is at src/app/movies/page.tsx — making it the /movies route.
// Creating a folder called "movies" and placing a page.tsx inside it
// automatically creates the /movies URL. Zero configuration needed.

import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { movies } from '@/data/movies'

export default async function MoviesPage() {
  // DEMO ONLY — simulates a slow data fetch so loading.tsx is visible
  // Remove this in a real app
  await new Promise(r => setTimeout(r, 1500))

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">All Movies</h1>
        <p className="mt-2 text-zinc-500">{movies.length} films in the collection</p>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {movies.map(movie => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <Card className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative aspect-2/3 w-full">
                <Image
                  src={movie.poster}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs font-bold text-amber-400">
                  ★ {movie.rating}
                </div>
              </div>
              <CardContent className="p-3">
                <p className="truncate font-semibold text-zinc-900">{movie.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{movie.year}</p>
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
  )
}
