// ROUTING CONCEPT: This file is at src/app/movies/[id]/page.tsx.
// The square brackets [id] create a DYNAMIC route segment.
// This single file handles ALL of these URLs:
//   /movies/1  →  params.id = "1"
//   /movies/5  →  params.id = "5"
//   /movies/12 →  params.id = "12"
// Access the dynamic value via the `params` prop.

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { getMovieById, movies } from '@/data/movies'

type Props = {
  params: Promise<{ id: string }>
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params
  const movie = getMovieById(id)

  if (!movie) notFound()

  const related = movies
    .filter(m => m.id !== movie.id && m.genre.some(g => movie.genre.includes(g)))
    .slice(0, 4)

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/movies"
        className="mb-8 inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900"
      >
        ← Back to Movies
      </Link>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {/* Poster */}
        <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl shadow-xl md:col-span-1">
          <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
        </div>

        {/* Details */}
        <div className="md:col-span-2">
          <div className="mb-3 flex flex-wrap gap-2">
            {movie.genre.map(g => (
              <Link key={g} href={`/genres/${g.toLowerCase()}`}>
                <Badge className="cursor-pointer bg-amber-100 text-amber-800 hover:bg-amber-200">
                  {g}
                </Badge>
              </Link>
            ))}
          </div>

          <h1 className="mb-2 text-4xl font-bold text-zinc-900">{movie.title}</h1>
          <p className="mb-6 text-zinc-500">{movie.year}</p>

          <div className="mb-6 flex items-center gap-3">
            <span className="text-4xl font-bold text-amber-500">★ {movie.rating}</span>
            <span className="text-sm text-zinc-400">/ 10</span>
          </div>

          <p className="mb-8 text-lg leading-relaxed text-zinc-600">{movie.description}</p>

          <div className="flex gap-3">
            <Button className="bg-amber-500 text-zinc-900 hover:bg-amber-400">
              + Add to Watchlist
            </Button>
            <Button variant="outline">Share</Button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-zinc-900">You might also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map(m => (
              <Link key={m.id} href={`/movies/${m.id}`}>
                <div className="relative aspect-2/3 w-full overflow-hidden rounded-lg">
                  <Image src={m.poster} alt={m.title} fill className="object-cover transition-transform hover:scale-105" />
                </div>
                <p className="mt-2 truncate text-sm font-medium text-zinc-800">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
